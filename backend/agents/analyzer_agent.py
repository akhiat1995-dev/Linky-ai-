# agents/analyzer_agent.py

import json
import time
from utils.llm_manager import llm_hub
from scoring.scorer import score_section

# ==============================================================
# SECTION ANALYSIS
# ==============================================================

def analyze_single_section(section_name: str, text: str) -> dict:
    """Analyze a single profile section using the centralized LLM hub (Agent 1)."""
    system_prompt = """
You are Agent 1 of the LINKY evaluator.
Your task is to assess LinkedIn profile sections and return structured JSON only.

SCORING RULES:
- Use a scale of 0 to 100 (0 = missing/unprofessional, 100 = expert level).
- Be strict but fair. 
- If content is missing, assign score 0.

JSON FORMAT:
{
  "score": <int 0-100>,
  "issues": ["list of specific problems"],
  "missing": ["list of missing elements"],
  "suggest": "short actionable improvement"
}
"""
    
    user_prompt = f"""
Evaluate the following LinkedIn profile section:

SECTION: {section_name}

TEXT:
{text if text.strip() else "[EMPTY CONTENT]"}
"""

    try:
        response = llm_hub.generate_content(system_prompt, user_prompt)
        output = response.text.strip()
        
        # Clean up possible markdown artifacts (ensure no markdown code fences)
        if "```" in output:
            output = output.split("```")[1]
            if output.startswith("json"):
                output = output[4:].strip()
            output = output.strip()
            
        return json.loads(output)
        
    except Exception as e:
        print(f"[ERROR] Agent 1 evaluation failed: {e}")
        # Final fallback to heuristic scoring
        return {
            "score": score_section(section_name, text),
            "issues": ["Model connection failed or returned invalid data."],
            "missing": ["Could not perform deep AI analysis at this time."],
            "suggest": "Ensure your profile uses professional language and clear formatting."
        }


def analyze_sections(sections_dict: dict) -> dict:
    """Analyze all sections and produce structured results."""
    results = {}

    for section_name, texts in sections_dict.items():
        # =============== FIX FOR DICT -> STR ==================
        normalized = []

        if isinstance(texts, list):
            for item in texts:
                if isinstance(item, dict):
                    normalized.append(item.get("text", ""))
                else:
                    try:
                        normalized.append(str(item))
                    except:
                        normalized.append("")
        else:
            normalized.append(str(texts))

        combined_text = "\n".join(normalized).strip()
        # ======================================================

        section_result = analyze_single_section(section_name, combined_text)
        results[section_name] = section_result

    return results
