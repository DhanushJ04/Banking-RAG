from langchain_chroma import Chroma

from app.embeddings.embedder import embeddings

from app.retrievers.hybrid_retriever import (
    hybrid_retriever
)


def load_bm25_index():

    db = Chroma(
        persist_directory="chroma_db",
        embedding_function=embeddings
    )

    all_docs = db.get()

    documents = []

    texts = all_docs["documents"]

    metadatas = all_docs["metadatas"]

    for text, metadata in zip(
        texts,
        metadatas
    ):

        class TempDoc:
            pass

        doc = TempDoc()

        doc.page_content = text

        doc.metadata = metadata

        documents.append(doc)

    hybrid_retriever.build_index(
        documents
    )

    print(
        f"BM25 Loaded: {len(documents)} chunks"
    )