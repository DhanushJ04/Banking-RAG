from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate

from app.services.metadata_filter_service import search_by_document_type

from app.retrievers.reranker import rerank_documents

llm = ChatOllama(
    model="llama3.2:1b"
)

template = """
You are an expert AI Banking Assistant.

Answer ONLY from the provided context.

Context:
{context}

Question:
{question}

Answer:
"""

prompt = ChatPromptTemplate.from_template(template)


def ask_by_document_type(
        question: str,
        document_type: str
):
    
    docs = search_by_document_type(
        question,
        document_type,
        k=10
    )

    docs = rerank_documents(
        question,
        docs,
        top_k=5
    )

    if not docs:

        return{
            "answer": "No relevant information found.",
            "sources": []
        }
    
    context = "\n\n".join(
        doc.page_content
        for doc in docs
    )

    response = llm.invoke(
        prompt.format(
            context=context,
            question=question
        )
    )

    sources = []

    seen = set()

    for doc in docs:

        source = doc.metadata.get("source")

        page = doc.metadata.get("page")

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