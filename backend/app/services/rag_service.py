from langchain_chroma import Chroma
from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate

from app.chains.rag_chain import ask_banking_question
from app.embeddings.embedder import embeddings
from app.config import OLLAMA_MODEL, OLLAMA_BASE_URL


# =========================
# VECTOR DB
# =========================

db = Chroma(
    persist_directory="chroma_db",
    embedding_function=embeddings
)


# =========================
# LLM
# =========================

llm = ChatOllama(
    model=OLLAMA_MODEL,
    base_url=OLLAMA_BASE_URL,
)


# =========================
# PROMPT
# =========================

template = """
You are an expert AI Banking Knowledge Assistant.

Answer ONLY from the provided context.

STRICT RULES:
- Do NOT use outside knowledge.
- Do NOT hallucinate.
- If information is missing, clearly say so.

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
# FILTERED RAG
# =========================

def ask_banking_question_filtered(
    question: str,
    filename: str,
    chat_history: list= []
):

    docs = db.similarity_search(
        query=question,
        k=5,
        filter={
            "uploaded_file": filename
        }
    )

    if not docs:

        return {
            "answer":
            "No relevant information found in the selected document.",
            "sources": []
        }
    
    history_text = ""

    for message in chat_history:

        role = message.get("type", "user")

        content = message.get("text", "")

        history_text += (f"{role}: {content}\n")

    context = "\n\n".join(
        [doc.page_content for doc in docs]
    )

    final_prompt = prompt.format(
        chat_history=history_text,
        context=context,
        question=question
    )

    response = llm.invoke(
        final_prompt
    )

    sources = []

    seen = set()

    for doc in docs:

        source = doc.metadata.get(
            "source"
        )

        page = doc.metadata.get(
            "page"
        )

        key = f"{source}_{page}"

        if key not in seen:

            seen.add(key)

            sources.append({
                "file": source,
                "page": page
            })

    return {
        "answer": response.content,
        "sources": sources
    }