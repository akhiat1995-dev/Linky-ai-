import time
import json
from openai import OpenAI
from config import GROQ_API_KEY, GROQ_BASE_URL, OPENROUTER_API_KEY, OPENROUTER_BASE_URL, PRIMARY_LLM, FALLBACK_LLM

class LLMManager:
    def __init__(self):
        self.groq_key = GROQ_API_KEY
        self.openrouter_key = OPENROUTER_API_KEY
        self.groq_url = GROQ_BASE_URL
        self.openrouter_url = OPENROUTER_BASE_URL
        self.primary_model = PRIMARY_LLM
        self.fallback_model = FALLBACK_LLM

        self._groq_client = None
        self._openrouter_client = None

    @property
    def groq_client(self):
        if self._groq_client is None:
            if not self.groq_key:
                return None
            self._groq_client = OpenAI(
                base_url=self.groq_url,
                api_key=self.groq_key,
            )
        return self._groq_client

    @property
    def openrouter_client(self):
        if self._openrouter_client is None:
            if not self.openrouter_key:
                return None
            self._openrouter_client = OpenAI(
                base_url=self.openrouter_url,
                api_key=self.openrouter_key,
            )
        return self._openrouter_client

    def generate_content(self, system_prompt: str, user_prompt: str, model: str = None):
        if model is None:
            model = self.primary_model

        try:
            client = self.groq_client
            if not client:
                raise ValueError("GROQ_API_KEY is missing")

            print(f"[LLM] Groq: {model}...")
            response = client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.2,
                max_tokens=4096,
                response_format={"type": "json_object"}
            )
            return self._shim_response(response)

        except Exception as e:
            msg = f"Groq ({model}) failed: {str(e)}"
            print(f"[LLM] {msg}")
            with open("llm_error.log", "a") as f:
                f.write(msg + "\n")

            try:
                client = self.openrouter_client
                if not client or not self.openrouter_key:
                    raise ValueError("OPENROUTER_API_KEY is missing or client failed to init")

                fallback_model = self.fallback_model
                print(f"[LLM] Falling back to: {fallback_model} via OpenRouter...")
                response = client.chat.completions.create(
                    model=fallback_model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt}
                    ],
                    temperature=0.2,
                    max_tokens=4096,
                    response_format={"type": "json_object"}
                )
                return self._shim_response(response)

            except Exception as fe:
                print(f"[LLM] Fallback also failed: {fe}")
                raise Exception(f"All LLMs failed. Primary(Groq): {e} | Fallback(OpenRouter): {fe}")

    def _shim_response(self, response):
        class ResponseShim:
            def __init__(self, text):
                self.text = text
        return ResponseShim(response.choices[0].message.content)

llm_hub = LLMManager()
