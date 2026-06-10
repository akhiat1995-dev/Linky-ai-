import json
from utils.llm_manager import llm_hub
from objectives import OBJECTIVES, DEFAULT_OBJECTIVE

BASE_SYSTEM_PROMPT = """You are an ATS (Applicant Tracking System) matching expert.
Compare a LinkedIn profile against a job description and return a structured match analysis.

OBJECTIVE CONTEXT: {objective_context}

For each profile section, evaluate:
- **match**: how well this section aligns with the job requirements (0-100)
- **matched_items**: specific skills/experiences that match
- **missing_items**: specific skills/experiences the job requires but the profile lacks
- **suggest**: how to improve this section for this specific job

Then provide:
- **overall_match**: overall match percentage (0-100)
- **verdict**: "strong_match", "good_match", "partial_match", or "weak_match"
- **summary_en**: 2-3 sentence English summary
- **summary_fr**: 2-3 sentence French summary

OUTPUT FORMAT (JSON only):
{{ 
  "overall_match": 75,
  "verdict": "good_match",
  "sections": {{
    "experience": {{
      "match": 80,
      "matched_items": ["supply chain management", "team leadership"],
      "missing_items": ["ERP system experience", "budget management"],
      "suggest": "Add specific ERP tools you've used"
    }}
  }},
  "summary_en": "...",
  "summary_fr": "..."
}}

Evaluate ALL sections present. Be strict but fair."""

def match_profile(job_description: str, profile_sections: dict, objective: str = DEFAULT_OBJECTIVE) -> dict:
    obj = OBJECTIVES.get(objective, OBJECTIVES[DEFAULT_OBJECTIVE])
    system_prompt = BASE_SYSTEM_PROMPT.format(objective_context=obj["prompt_context"])

    sections_block = ""
    for name, text in profile_sections.items():
        label = text if text else "[EMPTY]"
        sections_block += f"--- {name} ---\n{label[:2000]}\n\n"

    user_prompt = f"""JOB DESCRIPTION:
{job_description[:3000]}

PROFILE SECTIONS:
{sections_block}"""

    try:
        response = llm_hub.generate_content(system_prompt, user_prompt)
        output = response.text.strip()
        if "```" in output:
            output = output.split("```")[1]
            if output.startswith("json"):
                output = output[4:].strip()
            output = output.strip()
        result = json.loads(output)

        if not isinstance(result.get("sections"), dict):
            result["sections"] = {}

        return {
            "overall_match": result.get("overall_match", 50),
            "verdict": result.get("verdict", "partial_match"),
            "sections": result["sections"],
            "summary_en": result.get("summary_en", "Analysis completed."),
            "summary_fr": result.get("summary_fr", "Analyse terminée."),
        }

    except Exception as e:
        print(f"[ERROR] Matching agent failed: {e}")
        return {
            "overall_match": 50,
            "verdict": "partial_match",
            "sections": {},
            "summary_en": "AI match analysis unavailable. Manual review recommended.",
            "summary_fr": "Analyse de correspondance indisponible. Révision manuelle recommandée.",
        }
