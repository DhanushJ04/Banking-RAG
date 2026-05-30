from langchain_core.chat_history import (
    InMemoryChatMessageHistory
)

# =========================
# MEMORY STORE
# =========================

conversation_memories = {}


# =========================
# GET MEMORY
# =========================

def get_memory(
    conversation_id: str
):

    if conversation_id not in conversation_memories:

        conversation_memories[
            conversation_id
        ] = (
            InMemoryChatMessageHistory()
        )

    return conversation_memories[
        conversation_id
    ]