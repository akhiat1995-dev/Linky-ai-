# agents/test_structure_agent.py

from agents.structure_agent import extract_structure
import json

def test_structure_extraction():
    sample_text = """
    Jane Doe
    Full Stack Developer | AI Enthusiast
    New York, NY
    
    Summary
    I am a passionate developer with 5 years of experience in building scalable web applications.
    
    Experience
    Senior Developer at Tech Corp
    Jan 2020 - Present
    - Lead a team of 10 developers
    - Implemented a new microservices architecture
    
    Education
    Bachelor of Science in Computer Science
    University of Technology
    
    Skills
    Python, JavaScript, React, Node.js, AWS
    """
    
    print("Testing Structure Extraction Agent...")
    result = extract_structure(sample_text)
    
    print("\n[RESULT]")
    print(json.dumps(result, indent=2))
    
    # Assertions
    assert "candidate_name" in result
    assert "sections" in result
    assert result["candidate_name"] != "Unknown"
    assert "experience" in result["sections"]
    assert "education" in result["sections"]
    
    print("\n✅ Structure Extraction Test Passed!")

if __name__ == "__main__":
    test_structure_extraction()
