from langchain_chroma import Chroma

from app.embeddings.embedder import embeddings


db = Chroma(
    persist_directory="chroma_db",
    embedding_function=embeddings
)


def search_by_document_type(
    question: str,
    document_type: str,
    k: int = 5
):

    docs = db.similarity_search(
        query=question,
        k=k,
        filter={
            "document_type": document_type
        }
    )

    return docs