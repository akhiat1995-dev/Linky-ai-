# agents/test_report_agent.py
import sys
import os

# Add parent directory to path so we can import modules from backend root
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from agents.report_agent import generate_final_report

section_scores = {
    "headline": 75,
    "about": 50,
    "experience": 80,
    "education": 90
}

global_score = 72

analysis_results = {
    "headline": {"score": 75, "suggest": "Clear but lacks metrics"},
    "about": {"score": 50, "suggest": "Too generic, missing value-proposition"},
    "experience": {"score": 80, "suggest": "Strong, measurable achievements"}
}

report = generate_final_report(section_scores, global_score, analysis_results)

print("\n=== ENGLISH REPORT ===\n")
print(report["english"])
print("\n=== FRENCH REPORT ===\n")
print(report["french"])
