from fastapi import APIRouter
from pydantic import BaseModel

from app.chains.rag_chain import (
    ask_banking_question
)

from app.services.rag_service import (
    ask_banking_question_filtered
)

from app.services.metadata_filter_service import search_by_document_type

from app.services.document_type_rag import ask_by_document_type

# =========================
# ROUTER
# =========================

router = APIRouter()

# =========================
# REQUEST MODEL
# =========================

class ChatRequest(BaseModel):

    question: str

    selected_document: str | None = None

    selected_document_type: str | None = None

    conversation_id: str | None = None

    chat_history: list = []


# =========================
# CHAT ENDPOINT
# =========================
@router.post("/chat")
def chat(request: ChatRequest):

    # =========================
    # DOCUMENT TYPE SEARCH
    # =========================

    if request.selected_document_type:

        return ask_by_document_type(
            question=request.question,
            document_type=request.selected_document_type
        )

    # =========================
    # SINGLE DOCUMENT SEARCH
    # =========================

    if request.selected_document:

        return ask_banking_question_filtered(
            question=request.question,
            filename=request.selected_document,
            chat_history=request.chat_history
        )

    # =========================
    # ALL DOCUMENTS SEARCH
    # =========================

    return ask_banking_question(
        question=request.question,
        conversation_id=request.conversation_id,
        chat_history=request.chat_history
    )


# =========================
# FILTER TEST ENDPOINT
# =========================

@router.post("/chat-filtered")
def chat_filtered(request: ChatRequest):

    return ask_banking_question_filtered(
        request.question,
        "Digital banking guidelines.pdf"
    )



@router.post("/chat-by-type")
def chat_by_type(
    request: ChatRequest
):

    docs = search_by_document_type(
        request.question,
        request.selected_document_type
    )

    return {
        "count": len(docs),
        "sample":
        docs[0].page_content[:500]
        if docs
        else "No results"
    }