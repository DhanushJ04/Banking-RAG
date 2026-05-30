from langchain_text_splitters import RecursiveCharacterTextSplitter
from app.loaders.pdf_loader import docs

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)

chunks = splitter.split_documents(docs)

print(f"Total Chunks Created: {len(chunks)}")

print("\nFIRST CHUNK:\n")

print(chunks[0].page_content)

print("\nCHUNK METADATA:\n")

print(chunks[0].metadata)