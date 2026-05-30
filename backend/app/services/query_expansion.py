from langchain_ollama import ChatOllama

llm = ChatOllama(
    model="llama3.2:1b"
)


def expand_query(question: str):

    prompt = f"""
Generate exactly 3 alternative search queries.

Rules:
- Maximum 6 words per query.
- No explanations.
- No numbering.
- No punctuation.
- One query per line.

Question:
{question}
"""

    response = llm.invoke(prompt)

    queries = []

    for line in response.content.split("\n"):

        line = line.strip()

        if not line:
            continue

        # Skip long sentences
        if len(line.split()) > 6:
            continue

        queries.append(line)

    return [question] + queries[:3]