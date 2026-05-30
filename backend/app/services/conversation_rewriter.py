from langchain_ollama import ChatOllama


llm = ChatOllama(
    model="llama3.2:1b"
)


def rewrite_with_history(
    question: str,
    chat_history: list
):

    if not chat_history:
        return question

    history_text = ""

    for msg in chat_history[-6:]:

        role = msg.get(
            "type",
            "user"
        )

        text = msg.get(
            "text",
            ""
        )

        history_text += (
            f"{role}: {text}\n"
        )

    prompt = f"""
You are a query rewriting assistant.

Your job is to rewrite the latest question so it can be understood without the conversation history.

Rules:
- Replace pronouns such as "it", "this", "that", "they", "them" with the actual subject from the conversation.
- Preserve the user's intent.
- Do not answer the question.
- Return only the rewritten question.
- If the latest question is already complete, return it unchanged.

Conversation:
{history_text}

Latest Question:
{question}

Rewritten Question:
"""

    response = llm.invoke(
        prompt
    )

    return response.content.strip()