# backend/config.py

import os
from dotenv import load_dotenv

load_dotenv()

# API Keys
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

# OpenRouter Configuration
OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"

# Models
PRIMARY_LLM = "openai/gpt-4o"
FALLBACK_LLM = "meta-llama/llama-3.1-70b-instruct"

# For legacy compatibility if needed
DEFAULT_MODEL_NAME = PRIMARY_LLM
