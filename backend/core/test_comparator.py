from core.comparator import compare_chunks

def test_comparator():
    # Mock user chunks
    chunks = [
        {"section": "about", "text": "I am a passionate developer.", "chunk_type": "user"}
    ]

    print("Running comparator...")
    comparisons = compare_chunks(chunks, k=1)
    
    for comp in comparisons:
        print(f"--- Comparison for {comp['section']} ---")
        print(f"User Text: {comp['user_text']}")
        print(f"Reference Match ({len(comp['reference_texts'])}):")
        for ref in comp['reference_texts']:
            print(f"- {ref['content'][:100]}...")

if __name__ == "__main__":
    test_comparator()
