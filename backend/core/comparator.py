from core.vector_store import load_master_index

def compare_chunks(chunks: list, k: int = 3) -> list:
    """
    For each user chunk, retrieve relevant master reference chunks
    from FAISS and build a comparison object.
    """

    vectorstore = load_master_index()
    comparisons = []

    for chunk in chunks:
        results = vectorstore.similarity_search(
            chunk["text"],
            k=k
        )

        comparisons.append({
            "section": chunk["section"],
            "chunk_type": chunk.get("chunk_type"),
            "user_text": chunk["text"],
            "reference_texts": [
                {
                    "section": r.metadata.get("section"),
                    "content": r.page_content
                }
                for r in results
            ]
        })

    return comparisons
