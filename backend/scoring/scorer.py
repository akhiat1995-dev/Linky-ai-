# scoring/scorer.py

"""
Scoring engine for Linky AI

This file:
- Calculates section scores from analyzer outputs
- Applies weights per LinkedIn section
- Computes weighted global score
- Converts numeric score to human-readable grade (A+ ... F)
"""

import json

# Weight per section | total should be 1.0
SECTION_WEIGHTS = {
    "headline": 0.18,
    "about": 0.18,
    "experience": 0.20,
    "education": 0.12,
    "skills": 0.12,
    "projects": 0.08,
    "certifications": 0.07,
    "contact": 0.05,
}


def normalize_score(score: int) -> int:
    """Ensure valid range 0-100."""
    return max(0, min(100, score))


def score_section(section_name: str, text: str) -> int:
    """Fallback heuristic scoring when LLM fails to return valid JSON."""
    if not text or len(text.strip()) < 10:
        return 20
    if len(text.strip()) > 300:
        return 75
    if len(text.strip()) > 100:
        return 60
    return 40


def grade_from_score(score: int) -> str:
    """Convert numeric score → grade."""

    if score >= 80:
        return "A+ Perfect"
    elif score >= 60:
        return "A Very Good"
    elif score >= 40:
        return "B Good"
    else:
        return "F Weak – needs improvement"


def calculate_scores(analysis_results: dict) -> tuple:
    """
    Input:
      analysis_results = {
        "headline": '{"score":75,"suggest":"..."}',
        ...
      }

    Output:
      section_scores = { "headline":75, ... }
      global_score = int
    """

    section_scores = {}
    weighted_sum = 0.0
    total_weights_used = 0.0

    for section, raw_json in analysis_results.items():
        weight = SECTION_WEIGHTS.get(section, 0)

        if weight == 0:
            continue  # ignore unknown section

        if isinstance(raw_json, dict):
            parsed = raw_json
        else:
            try:
                parsed = json.loads(raw_json)
            except:
                parsed = {}
        
        score = float(parsed.get("score", 0))
        score = max(0.0, min(100.0, score))

        # Save
        section_scores[section] = score

        # Weighted score
        weighted_sum += score * weight
        total_weights_used += weight

    # Avoid divide by zero
    if total_weights_used > 0:
        global_score = weighted_sum / total_weights_used
    else:
        global_score = 0.0

    # Round to nearest integer and ensure range
    final_global_score = int(round(global_score))
    final_global_score = max(0, min(100, final_global_score))

    return section_scores, final_global_score
