from scoring.scorer import score_chunk_analysis, aggregate_section_scores, compute_global_score

# Fake output from Agent 1
chunk_results = [
    {"section": "headline", "score": 60},
    {"section": "headline", "score": 50},
    {"section": "about", "score": 20},
    {"section": "experience", "score": 70},
    {"section": "education", "score": 80},
]

# Group by section
sections = {
    "headline": [],
    "about": [],
    "experience": [],
    "education": []
}

for chunk in chunk_results:
    sections[chunk["section"]].append(score_chunk_analysis(chunk))

# Aggregate scores per section
section_scores = {
    s: aggregate_section_scores(scores)
    for s, scores in sections.items()
}

# Compute global score
global_score = compute_global_score(section_scores)

print("\n=== SECTION SCORES ===")
print(section_scores)

print("\n=== GLOBAL SCORE ===")
print(global_score)
