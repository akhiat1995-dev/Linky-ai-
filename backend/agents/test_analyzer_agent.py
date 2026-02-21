import sys
import os

# Add parent directory to path so we can import modules from backend root
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from agents.analyzer_agent import analyze_sections

test_data = {
    "about": ["I am a passionate developer with experience in React and Python."]
}

result = analyze_sections(test_data)

print("\n=== ANALYSIS RESULT ===")
import json
print(json.dumps(result, indent=2))
