# utils/llm_manager.py

import time
import json
from openai import OpenAI
from config import OPENAI_API_KEY, OPENROUTER_API_KEY, OPENROUTER_BASE_URL, PRIMARY_LLM, FALLBACK_LLM

class LLMManager:
    def __init__(self):
        self.openai_key = OPENAI_API_KEY
        self.openrouter_key = OPENROUTER_API_KEY
        self.openrouter_url = OPENROUTER_BASE_URL
        self.primary_model = PRIMARY_LLM
        self.fallback_model = FALLBACK_LLM
        
        self._openai_client = None
        self._openrouter_client = None

    @property
    def openai_client(self):
        if self._openai_client is None:
            if not self.openai_key:
                # Provide a dummy key if missing to avoid immediate crash in some versions,
                # though we handle the missing key check in generate_content.
                # However, the best way is to only use it if we have it.
                return None
            self._openai_client = OpenAI(api_key=self.openai_key)
        return self._openai_client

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

    def generate_content(self, system_prompt: str, user_prompt: str):
        """
        Primary logic: Try OpenAI GPT-5.2.
        Fallback: If error/quota hit, try OpenRouter Llama-3.1-70B.
        """
        
        # 1. Try Primary (OpenAI direct or OpenRouter)
        try:
            # If we have an OpenAI key and model is not prefixed with 'openai/', try direct
            if self.openai_key and not self.primary_model.startswith("openai/"):
                client = self.openai_client
                print(f"[LLM] 🚀 Trying Primary (Direct): {self.primary_model}...")
            else:
                # Use OpenRouter for primary if no OpenAI key or explicit prefix
                client = self.openrouter_client
                print(f"[LLM] 🚀 Trying Primary (OpenRouter): {self.primary_model}...")

            if not client:
                 raise ValueError("No valid client available for primary model")

            response = client.chat.completions.create(
                model=self.primary_model,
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
            msg = f"Primary failed: {str(e)}"
            print(f"[LLM] ⚠️ {msg}")
            with open("llm_error.log", "a") as f:
                f.write(msg + "\n")
            
            # 2. Fallback (OpenRouter)
            try:
                client = self.openrouter_client
                if not client or not self.openrouter_key:
                    raise ValueError("OPENROUTER_API_KEY is missing or client failed to init")
                
                print(f"[LLM] 🔄 Falling back to: {self.fallback_model} via OpenRouter...")
                response = client.chat.completions.create(
                    model=self.fallback_model,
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
                print(f"[LLM] ❌ Fallback also failed: {fe}")
                raise Exception(f"All LLMs failed. Primary: {e} | Fallback: {fe}")

    def _shim_response(self, response):
        """Standardize response object."""
        class ResponseShim:
            def __init__(self, text):
                self.text = text
        return ResponseShim(response.choices[0].message.content)

# Global instance
llm_hub = LLMManager()
