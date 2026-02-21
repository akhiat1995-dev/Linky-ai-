from core.vector_store import load_master_index

def test_retrieval():
    vectorstore = load_master_index()

    query = "Digital marketer helping small businesses grow on LinkedIn"

    results = vectorstore.similarity_search(query, k=2)

    for i, doc in enumerate(results, 1):
        print(f"\n--- Result {i} ---")
        print("Section:", doc.metadata.get("section"))
        print(doc.page_content[:300])

if __name__ == "__main__":
    test_retrieval()
