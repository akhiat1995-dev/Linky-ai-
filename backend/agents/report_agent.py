# agents/report_agent.py

import json
from scoring.scorer import grade_from_score
from utils.llm_manager import llm_hub

def generate_final_report(section_scores: dict, global_score: int, analysis_results: dict) -> dict:
    """
    Generate a detailed bilingual report using the centralized LLM hub.
    Integrates:
      - weighted scoring
      - section grades
      - analyzer suggestions
    """

    # Build structured summary to prevent hallucinations
    structured_summary = {}

    for section, score in section_scores.items():
        grade = grade_from_score(score)

        # extract suggestion if exists
        suggestion = ""
        # analysis_results is now a dict of {section_name: section_data}
        section_data = analysis_results.get(section, {})

        if isinstance(section_data, dict):
            suggestion = section_data.get("suggest", "")
        
        structured_summary[section] = {
            "score": score,
            "grade": grade,
            "suggestion": suggestion
        }

    payload = json.dumps({
        "global_score": global_score,
        "global_grade": grade_from_score(global_score),
        "sections": structured_summary
    }, ensure_ascii=False, indent=2)

    system_prompt = """
You are Agent 2 of LINKY.
Create a bilingual (EN/FR) final evaluation report from structured evaluation data.
Tone: professional, motivating, concise.
Do not invent facts — summarize what already exists.
"""

    user_prompt = f"""
Generate a final report for this evaluation:

{payload}


JSON OUTPUT

{{
  "english": "...",
  "french": "..."
}}
"""

    try:
        response = llm_hub.generate_content(system_prompt, user_prompt)
        text = response.text.strip()
        
        # Clean up possible markdown artifacts (ensure no markdown code fences)
        if "```" in text:
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:].strip()
            text = text.strip()

        parsed = json.loads(text)
        if "english" in parsed or "french" in parsed:
            return parsed
            
    except Exception as e:
        print(f"[ERROR] Report generation failed: {e}")

    # Fallback if AI fails completely
    return {
        "english": f"Evaluation complete. Global Score: {global_score}/100. Grade: {grade_from_score(global_score)}.",
        "french": f"Évaluation terminée. Score global : {global_score}/100. Note : {grade_from_score(global_score)}."
    }
