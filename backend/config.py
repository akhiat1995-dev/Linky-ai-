import os
from dotenv import load_dotenv

load_dotenv()

# API Keys
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

# Groq Configuration
GROQ_BASE_URL = "https://api.groq.com/openai/v1"

# OpenRouter Configuration (fallback)
OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"

# Models
PRIMARY_LLM = "llama-3.3-70b-versatile"
FALLBACK_LLM = "llama-3.1-8b-instant"
