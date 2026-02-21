import google.generativeai as genai
from config import GEMINI_API_KEY
import os

# Explicitly configure using the imported key
genai.configure(api_key=GEMINI_API_KEY)

print(f"API Key loaded: {GEMINI_API_KEY[:5]}...{GEMINI_API_KEY[-4:] if GEMINI_API_KEY else 'None'}")

try:
    print("Listing models...")
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
except Exception as e:
    print(f"Error listing models: {e}")
