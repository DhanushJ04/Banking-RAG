from langchain_chroma import Chroma
from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from app.embeddings.embedder import embeddings
from app.retrievers.hybrid_retriever import hybrid_retriever
from app.retrievers.reranker import rerank_documents
from app.services.query_expansion import expand_query
from app.services.conversation_rewriter import rewrite_with_history
from app.chains.memory import get_memory
from app.services.query_corrector import correct_query
from app.config import (
    CHROMA_DB_DIR,
    OLLAMA_MODEL,
    OLLAMA_BASE_URL,
    TOP_K,
    FETCH_K
)

# =========================
# LOAD VECTOR DATABASE
# =========================

db = Chroma(
    persist_directory=CHROMA_DB_DIR,
    embedding_function=embeddings
)


# =========================
# RETRIEVER
# =========================

retriever = db.as_retriever(
    search_type="mmr",
    search_kwargs={
        "k": TOP_K,
        "fetch_k": FETCH_K
    }
)


# =========================
# LOCAL LLM
# =========================

llm = ChatOllama(
    model=OLLAMA_MODEL,
    base_url=OLLAMA_BASE_URL,
    temperature=0
)


# =========================
# QUERY REWRITE PROMPT
# =========================

rewrite_template = """
You are a query rewriting assistant.

Your job is ONLY to rewrite the user's latest question into a standalone search query.

Rules:
- Do NOT answer the question.
- Do NOT explain.
- Do NOT provide examples.
- Do NOT add extra information.
- Output ONLY the rewritten search query.
- Keep it short.

Conversation:
{chat_history}

Question:
{question}

Standalone Search Query:
"""

rewrite_prompt = ChatPromptTemplate.from_template(
    rewrite_template
)


# =========================
# MAIN ANSWER PROMPT
# =========================

template = """
You are an expert AI Banking Knowledge Assistant.

Answer ONLY from the provided context.

STRICT RULES:

- Use ONLY information present in Context.
- Never use outside knowledge.
- Never invent banking products.
- Never invent examples.
- Never invent companies.
- Never invent regulations.
- If the answer is not present in Context, say:

"I could not find sufficient information in the provided documents."

- If the user asks for an example, provide ONLY examples explicitly mentioned in Context.
- If Context contains multiple relevant points, combine them carefully.
- Keep answers concise and factual.
- Use bullet points when appropriate.
- Use short paragraphs.
- Do not repeat information.
- Do not mention information that does not appear in Context.

Conversation History:
{chat_history}

Context:
{context}

Question:
{question}

Answer:
"""

prompt = ChatPromptTemplate.from_template(
    template
)


# =========================
# MAIN RAG FUNCTION
# =========================

def ask_banking_question(
    question: str,
    conversation_id: str,
    chat_history: list = []
):
    
    memory = get_memory(conversation_id)

    print("\n==============================")
    print("MEMORY SIZE")
    print("==============================")
    print(len(memory.messages))
    
    # =========================
    # CONVERSATIONAL REWRITE
    # =========================
    memory_history = []

    for msg in memory.messages:
        memory_history.append({
            "type": msg.type,
            "text": msg.content
        })

    # =========================
    # SPELL CORRECTION
    # =========================

    question = correct_query(question)

    print(f"\nCORRECTED QUESTION: {question}")

    rewritten_from_history = (
        rewrite_with_history(
            question,
            memory_history
        )
    )

    print("\n==============================")
    print("CONVERSATION REWRITE")
    print("==============================")

    print(
        rewritten_from_history
    )

    # =========================
    # BUILD CHAT HISTORY
    # =========================

    history_text = ""

    for msg in memory.messages:

        history_text += (
            f"{msg.type}: {msg.content}\n"
        )

    # =========================
    # REWRITE QUESTION
    # =========================

    rewritten_question = (
        rewrite_prompt
        | llm
        | StrOutputParser()
    ).invoke({
        "chat_history": history_text,
        "question": rewritten_from_history
    })

    rewritten_question = rewritten_question.strip()

    if len(rewritten_question) > 150:
        rewritten_question = question

    print("\n==============================")
    print("REWRITTEN QUESTION")
    print("==============================")
    print(rewritten_question)


    # =========================
    # QUERY EXPANSION
    # =========================

    queries = expand_query(rewritten_question)

    print("\n==============================")
    print("EXPANDED QUERIES")
    print("==============================")

    for q in queries:
        print("-", q)
    

    # =========================
    # MULTI QUERY RETRIEVAL
    # =========================

    vector_results = []
    bm25_results = []

    for q in queries:

        vector_results.extend(
            db.similarity_search(
                q, 
                k=4
            )
        )

        bm25_results.extend(
            hybrid_retriever.search(
                q,
                k=4
            )
        )

    # =========================
    # MERGE RESULTS
    # =========================

    all_results = (
        vector_results + bm25_results
    )

    seen = set()

    docs = []

    for doc in all_results:
        
        content = doc.page_content

        if content not in seen:
            
            seen.add(content)

            docs.append(doc)

    # =========================
    # RERANK RESULTS
    # =========================
    docs = rerank_documents(
        rewritten_question,
        docs,
        top_k=5
    )

    print(f"\nRetrieved Documents: {len(docs)}")

    print("\n==============================")
    print("HYBRID SEARCH")
    print("==============================")

    print(f"Vector Results: {len(vector_results)}")

    print(f"BM25 Results: {len(bm25_results)}")

    print(f"Final Results: {len(docs)}")

    print(f"Reranked Results: {len(docs)}")

    # =========================
    # SAFETY CHECK
    # =========================

    if not docs:

        return {
            "answer": "No relevant documents found.",
            "sources": []
        }

    # =========================
    # DEBUG RETRIEVED CHUNKS
    # =========================

    print("\n==============================")
    print("RETRIEVED CHUNKS")
    print("==============================")

    for i, doc in enumerate(
        docs,
        start=1
    ):

        print(f"\n--- CHUNK {i} ---\n")

        print(
            doc.page_content[:700]
        )

        print("\nMETADATA:")

        print(doc.metadata)

    # =========================
    # COMBINE CONTEXT
    # =========================

    context = "\n\n".join(
        [
            f"Page {doc.metadata.get('page')}:\n{doc.page_content}"
            for doc in docs
        ]
    )

    print("\n==============================")
    print("RERANKED CHUNKS")
    print("==============================")

    for i, doc in enumerate(
        docs,
        start=1
    ):
        print(f"\nTop Chunk {i}\n")

        print(doc.page_content[:300])

    # =========================
    # FINAL PROMPT
    # =========================

    final_prompt = prompt.format(
        chat_history=history_text,
        context=context,
        question=question
    )

    # =========================
    # GENERATE RESPONSE
    # =========================

    response = llm.invoke(
        final_prompt
    )

    memory.add_user_message(question)

    memory.add_ai_message(response.content)

    # =========================
    # FORMAT SOURCES
    # =========================

    sources = []

    seen_sources = set()

    for doc in docs:

        source = doc.metadata.get(
            "source"
        )

        page = doc.metadata.get(
            "page"
        )

        source_key = (
            f"{source}_{page}"
        )

        if source_key not in seen_sources:

            seen_sources.add(
                source_key
            )

            sources.append({
                "file": source,
                "page": page
            })

    # =========================
    # FINAL RESPONSE
    # =========================

    return {
        "answer": response.content,
        "sources": sources
    }


# =========================
# TERMINAL TEST MODE
# =========================

if __name__ == "__main__":

    question = input(
        "\nAsk your banking question: "
    )

    result = ask_banking_question(
        question
    )

    print("\n==============================")
    print("AI RESPONSE")
    print("==============================\n")

    print(result["answer"])

    print("\n==============================")
    print("SOURCES")
    print("==============================")

    for i, source in enumerate(
        result["sources"],
        start=1
    ):

        print(f"\nSource {i}")

        print(
            f"File: {source['file']}"
        )

        print(
            f"Page: {source['page']}"
        )