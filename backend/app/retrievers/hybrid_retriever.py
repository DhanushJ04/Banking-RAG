from rank_bm25 import BM25Okapi


class HybridRetriever:

    def __init__(self):

        self.documents = []

        self.bm25 = None

    # =========================
    # BUILD BM25 INDEX
    # =========================

    def build_index(self, docs):

        self.documents = docs

        if not docs:

            self.bm25 = None

            return

        tokenized_docs = [

            doc.page_content.lower().split()

            for doc in docs
        ]

        self.bm25 = BM25Okapi(
            tokenized_docs
        )

        print(
            f"BM25 Index Built: {len(docs)} documents"
        )

    # =========================
    # BM25 SEARCH
    # =========================

    def search(
        self,
        query,
        k=5
    ):

        if self.bm25 is None:

            print(
                "BM25 index not available"
            )

            return []

        scores = self.bm25.get_scores(
            query.lower().split()
        )

        ranked = sorted(

            zip(
                self.documents,
                scores
            ),

            key=lambda x: x[1],

            reverse=True
        )

        results = [

            doc
            for doc, score
            in ranked[:k]
        ]

        return results


# =========================
# GLOBAL INSTANCE
# =========================

hybrid_retriever = HybridRetriever()