from langchain_chroma import Chroma

from app.utils.chunker import chunks
from app.embeddings.embedder import embeddings

print("Starting ChromaDB creation...")

print(f"Total chunks received: {len(chunks)}")

db = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="chroma_db"
)

print("ChromaDB vector store created successfully")