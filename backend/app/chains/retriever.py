from langchain_chroma import Chroma

from app.embeddings.embedder import embeddings

db = Chroma(
    persist_directory="chroma_db",
    embedding_function=embeddings
)

retriever = db.as_retriever(
    search_kwargs={"k": 5}
)

query = "What documents are required for opening an NRI account under RBI KYC rules?"

results = retriever.invoke(query)

print("\nTOP RETRIEVED RESULTS:\n")

for i, result in enumerate(results, start=1):
    print(f"\nRESULT {i}")
    print("=" * 50)

    print("\nCONTENT:\n")
    print(result.page_content[:1000])

    print("\nMETADATA:\n")
    print(result.metadata)
    