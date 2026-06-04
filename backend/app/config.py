# =========================
# LLM
# =========================

OLLAMA_MODEL = "llama3.2:1b"

OLLAMA_BASE_URL = (
    "http://host.docker.internal:11434"
)

# =========================
# CHROMA
# =========================

CHROMA_DB_DIR = "chroma_db"

# =========================
# UPLOADS
# =========================

UPLOAD_DIR = "uploaded_docs"

MAX_UPLOAD_SIZE = (
    20 * 1024 * 1024
)

# =========================
# CHUNKING
# =========================

CHUNK_SIZE = 1000

CHUNK_OVERLAP = 200

# =========================
# RETRIEVAL
# =========================

TOP_K = 5

FETCH_K = 20