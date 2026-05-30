import os

from fastapi import APIRouter

from langchain_chroma import Chroma

from app.embeddings.embedder import embeddings

router = APIRouter()

UPLOAD_DIR = "uploaded_docs"

db = Chroma(
    persist_directory="chroma_db",
    embedding_function=embeddings
)


# =========================
# LIST DOCUMENTS
# =========================

@router.get("/documents")
def get_documents():

    files = []

    if os.path.exists(UPLOAD_DIR):

        for file in os.listdir(UPLOAD_DIR):

            files.append(file)

    return {
        "documents": files
    }


# =========================
# DELETE DOCUMENT
# =========================

@router.delete("/documents/{filename}")
def delete_document(filename: str):

    file_path = os.path.join(
        UPLOAD_DIR,
        filename
    )

    if not os.path.exists(file_path):

        return {
            "status": "error",
            "message": "File not found"
        }

    # Delete PDF file
    os.remove(file_path)

    # Delete Chroma chunks
    collection = db._collection

    results = collection.get(
        where={
            "uploaded_file": filename
        }
    )

    ids = results.get("ids", [])

    if ids:

        collection.delete(ids=ids)

    return {
        "status": "success",
        "deleted": filename,
        "chunks_removed": len(ids)
    }