from fastapi import APIRouter
from langchain_chroma import Chroma

from app.embeddings.embedder import embeddings

router = APIRouter()

db = Chroma(
    persist_directory="chroma_db",
    embedding_function=embeddings
)


@router.get("/source")
def get_source_chunk(
    file: str,
    page: int
):
    
    results = db.get()

    for metadata, document in zip(
        results["metadatas"],
        results["documents"]
    ):
        
        source = metadata.get("source")
        source_page = metadata.get("page")

        if (source.endswith(file) and source_page == page):
            return {
                "content": document,
                "page": page,
                "file": file
            }
    
    return {
        "content": "Source not found"
    }