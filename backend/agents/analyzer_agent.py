import json
from utils.llm_manager import llm_hub
from scoring.scorer import score_section
from objectives import OBJECTIVES, DEFAULT_OBJECTIVE

MAX_CHARS_PER_SECTION = 2000

BASE_PROMPT = """You are the LINKY profile evaluator.
Assess ALL LinkedIn sections below and return a single JSON object evaluating each section.

SCORING RULES:
- 0-100 scale (0 = missing/unprofessional, 100 = expert level)
- Be strict but fair
- If content is missing or almost empty, assign 0

OBJECTIVE CONTEXT: {objective_context}

OUTPUT FORMAT:
{{ 
  "section_name": {{
    "score": <int 0-100>,
    "issues": ["specific problems"],
    "missing": ["missing elements"],
    "suggest": "one actionable improvement"
  }}
}}

Evaluate EVERY section provided. Do not skip any."""

def _normalize_sections(sections_dict: dict) -> dict:
    result = {}
    for section_name, texts in sections_dict.items():
        normalized = []
        if isinstance(texts, list):
            for item in texts:
                if isinstance(item, dict):
                    normalized.append(item.get("text", ""))
                else:
                    normalized.append(str(item))
        else:
            normalized.append(str(texts))
        combined = "\n".join(normalized).strip()
        combined = combined[:MAX_CHARS_PER_SECTION]
        result[section_name] = combined
    return result

def analyze_sections(sections_dict: dict, objective: str = DEFAULT_OBJECTIVE) -> dict:
    normalized = _normalize_sections(sections_dict)

    obj = OBJECTIVES.get(objective, OBJECTIVES[DEFAULT_OBJECTIVE])
    system_prompt = BASE_PROMPT.format(objective_context=obj["prompt_context"])

    sections_block = ""
    for name, text in normalized.items():
        label = text if text else "[EMPTY]"
        sections_block += f"--- {name} ---\n{label}\n\n"

    user_prompt = f"Analyze these LinkedIn profile sections:\n\n{sections_block}"

    try:
        response = llm_hub.generate_content(system_prompt, user_prompt)
        output = response.text.strip()
        if "```" in output:
            output = output.split("```")[1]
            if output.startswith("json"):
                output = output[4:].strip()
            output = output.strip()
        results = json.loads(output)
    except Exception as e:
        print(f"[ERROR] Batch analysis failed: {e}")
        results = {}

    final = {}
    for section_name in normalized:
        section_data = results.get(section_name)
        if isinstance(section_data, dict) and isinstance(section_data.get("score"), (int, float)):
            final[section_name] = section_data
        else:
            text = normalized[section_name]
            final[section_name] = {
                "score": score_section(section_name, text),
                "issues": ["Could not be analyzed by AI."],
                "missing": [],
                "suggest": "Review this section and add more detail."
            }
    return final
