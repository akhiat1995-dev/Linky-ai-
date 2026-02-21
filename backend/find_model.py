import google.generativeai as genai
from config import GEMINI_API_KEY

genai.configure(api_key=GEMINI_API_KEY)

try:
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            # Prefer flash model if available
            if 'flash' in m.name:
                print(f"SELECTED_MODEL:{m.name}")
                exit()
            # fallback to pro
            if 'pro' in m.name:
                print(f"SELECTED_MODEL:{m.name}")
                exit()
    
    # helper for just printing anything
    for m in genai.list_models():
         if 'generateContent' in m.supported_generation_methods:
             print(f"SELECTED_MODEL:{m.name}")
             exit()

except Exception as e:
    print(f"ERROR:{e}")
