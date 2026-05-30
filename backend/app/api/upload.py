import os
import uuid

from fastapi import APIRouter, UploadFile, File

from langchain_community.document_loaders import (
    PyPDFLoader
)

from langchain_text_splitters import (
    RecursiveCharacterTextSplitter
)

from langchain_chroma import Chroma

from app.embeddings.embedder import embeddings

from app.retrievers.hybrid_retriever import (
    hybrid_retriever
)

from app.services.document_classifier import classify_document

from app.config import (
    UPLOAD_DIR,
    MAX_UPLOAD_SIZE,
    CHUNK_SIZE,
    CHUNK_OVERLAP
)


router = APIRouter()


# =========================
# UPLOAD DIRECTORY
# =========================

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)


# =========================
# TEXT SPLITTER
# =========================

splitter = RecursiveCharacterTextSplitter(
    chunk_size=CHUNK_SIZE,
    chunk_overlap=CHUNK_OVERLAP
)


# =========================
# CHROMA DB
# =========================

db = Chroma(
    persist_directory="chroma_db",
    embedding_function=embeddings
)


# =========================
# PDF UPLOAD API
# =========================

@router.post("/upload-pdf")
async def upload_pdf(
    file: UploadFile = File(...)
):

    try:

        # =========================
        # FILE TYPE VALIDATION
        # =========================
        
        if not file.filename.lower().endswith(".pdf"):
            return {
                "status": "error",
                "message": "Only PDF files are allowed."
            }

        # =========================
        # FILE SIZE LIMIT
        # =========================

        MAX_SIZE = MAX_UPLOAD_SIZE

        file_content = await file.read()

        if len(file_content) > MAX_SIZE:
            
            return {
                "status": "error",
                "message":
                "File exceeds 20MB limit."
            }

        # =========================
        # SAVE FILE
        # =========================

        file_path = os.path.join(
            UPLOAD_DIR,
            file.filename
        )

        with open(
            file_path,
            "wb"
        ) as f:

            f.write(
                file_content
            )

        # =========================
        # LOAD PDF
        # =========================

        loader = PyPDFLoader(
            file_path
        )

        docs = loader.load()

        # =========================
        # SPLIT INTO CHUNKS
        # =========================

        chunks = splitter.split_documents(
            docs
        )

        # =========================
        # ADD METADATA
        # =========================

        ids = []

        for chunk in chunks:

            from datetime import datetime

            chunk.metadata["uploaded_file"] = file.filename

            chunk.metadata["uploaded_date"] = (datetime.now().strftime("%Y-%m-%d"))

            chunk.metadata["document_type"] = (classify_document(file.filename))

            ids.append(
                str(uuid.uuid4())
            )

        # =========================
        # STORE IN CHROMA
        # =========================

        db.add_documents(
            documents=chunks,
            ids=ids
        )

        # =========================
        # DEBUG METADATA
        # =========================

        print("\n====================")
        print("CHUNK METADATA")
        print("====================")

        print(chunks[0].metadata)

        print(f"Document Type: "f"{chunks[0].metadata['document_type']}")

        # =========================
        # REBUILD BM25 INDEX
        # =========================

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

        hybrid_retriever.build_index(documents)

        print(
            f"BM25 rebuilt with "
            f"{len(documents)} chunks"
        )

        # =========================
        # SUCCESS
        # =========================

        return {
            "status": "success",
            "file": file.filename,
            "chunks_added": len(chunks)
        }

    except Exception as e:

        return {
            "status": "error",
            "message": str(e)
        }