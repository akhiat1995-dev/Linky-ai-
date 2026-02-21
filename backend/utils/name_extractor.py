import re
import json

def extract_candidate_name(text: str) -> str:
    """
    Extract the candidate's full name from the LinkedIn profile text using robust heuristics.
    Prioritizes the first non-noise, non-header line that looks like a name.
    """
    if not text:
        return "Unknown Candidate"

    # Preliminary cleanup: Remove bracketed numbers like [1], (1), etc. at the start of lines
    clean_text = re.sub(r'^\s*[\[\(]\d+[\]\)]\s*', '', text, flags=re.MULTILINE)
    
    lines = [line.strip() for line in clean_text.split('\n') if line.strip()]
    
    # Common LinkedIn section headers and artifacts to ignore
    exclude_list = {
        "top skills", "experience", "education", "summary", "about", 
        "skills", "projects", "certifications", "contact", 
        "languages", "publications", "honors & awards", 
        "volunteering", "organizations", "recommendations", "interests",
        "profile", "page", "linkedin", "contact info", "summary info"
    }

    noise_patterns = [
        r'^\d+$',         # Just numbers
        r'^Page \d+',     # Page 1
        r'^http',         # URLs
        r'^www\.',        # URLs
        r'^linkedin\.com',
        r'^[^\w\s]+$',    # Just special characters
    ]

    for line in lines[:15]: # Scan first 15 lines
        # 1. Skip if it looks like JSON
        if line.startswith('{') or line.startswith('['):
            continue

        # 2. Skip noise
        is_noise = False
        for pattern in noise_patterns:
            if re.match(pattern, line, re.IGNORECASE):
                is_noise = True
                break
        if is_noise:
            continue

        # 3. Skip section headers
        if line.lower() in exclude_list:
            continue

        # 4. Name heuristic: 2 to 4 words
        words = line.split()
        if 2 <= len(words) <= 4:
            # Check for Title Case (First letter uppercase)
            # Most LinkedIn names are properly capitalized.
            caps_count = sum(1 for w in words if w and w[0].isupper())
            if caps_count >= 2:
                # Ensure no weird characters commonly found in headlines/URLs
                if not any(char in line for char in ['/', '|', '@', ':', 'http']):
                    return line

    return "Unknown Candidate"
