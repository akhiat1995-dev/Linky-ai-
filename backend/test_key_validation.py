from utils.llm_manager import llm_hub

def test_keys():
    print("--- Testing Linky LLM Hub ---")
    system_p = "You are a helpful assistant."
    user_p = "Hello, respond with a JSON object containing a 'status' key."
    
    try:
        print("Attempting to generate content (Primary -> Fallback)...")
        response = llm_hub.generate_content(system_p, user_p)
        print(f"SUCCESS! Output: {response.text}")
    except Exception as e:
        print(f"FAILED: {e}")

if __name__ == "__main__":
    test_keys()
