from pathlib import Path
from langchain_community.document_loaders import PyPDFDirectoryLoader

BASE_DIR = Path(__file__).resolve().parent.parent.parent.parent

DATA_PATH = BASE_DIR / "data"

loader = PyPDFDirectoryLoader(str(DATA_PATH))

docs = loader.load()

print(f"Total Pages Loaded: {len(docs)}")

print("\nFIRST DOCUMENT SAMPLE:\n")

print(docs[0].page_content[:1000])

print("\nMETADATA:\n")

print(docs[0].metadata)
