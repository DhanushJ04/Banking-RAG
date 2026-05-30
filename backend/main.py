from fastapi import FastAPI

from app.api.chat import router as chat_router

from fastapi.middleware.cors import CORSMiddleware

from app.api.upload import router as upload_router

from app.api.document_manager import router as document_router

from app.api.source import router as source_router

from app.retrievers.load_bm25 import load_bm25_index

# =========================
# CREATE FASTAPI APP
# =========================

app = FastAPI(
    title="Banking RAG API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# REGISTER ROUTES
# =========================

app.include_router(chat_router)

app.include_router(upload_router)

app.include_router(document_router)

app.include_router(source_router)



# =========================
# STARTUP
# =========================

@app.on_event("startup")
def startup_event():

    load_bm25_index()

# =========================
# ROOT ENDPOINT
# =========================

@app.get("/")

def root():

    return {
        "message": "Banking RAG API is running"
    }