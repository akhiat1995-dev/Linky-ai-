# core/section_detector.py
import re

"""
Improved Section Detector for LinkedIn Profile Text
--------------------------------------------------
This version extracts structured sections even when PDF text
does not contain standard LinkedIn headers.

Handled cases:
- Headline extracted from first lines after name
- Summary captured from big paragraph blocks ("Résumé", "Summary", etc.)
- Experience captured from bullet-like achievements or employment lines
- Contact expanded to detect websites, email, phone, LinkedIn
"""

SECTION_HEADERS = {
    "about": r"(about|summary|résumé|resume|profil)",
    "experience": r"(experience|expérience|work history|professional experience)",
    "education": r"(education|formation|degree|studies|dipl[oô]me)",
    "skills": r"( Top skills|skills|compétences|Principales compétences|competences|technologies)",
    "projects": r"(projects|projets)",
    "certifications": r"(certifications|certification|licenses)",
    "contact": r"(contact|coordonn[eé]es)"
}


CONTACT_PATTERNS = {
    "email": r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}",
    "phone": r"(\+?\d[\d\s\-]{7,15})",
    "linkedin": r"(https?://(www\.)?linkedin\.com/[^\s]+)",
    "website": r"(https?://[^\s]+)"
}


def detect_headline(lines):
    """
    Extract headline:
    - first bullet after name
    - OR first long line containing multiple roles separated by |
    """
    for line in lines[:10]:
        clean = line.strip()
        if "|" in clean and len(clean.split("|")) >= 2:
            return clean
        if len(clean.split()) > 3 and len(clean.split()) < 25:
            return clean
    return ""


def detect_contacts(full_text):
    contact_lines = []
    for label, pattern in CONTACT_PATTERNS.items():
        matches = re.findall(pattern, full_text, re.IGNORECASE)
        for m in matches:
            value = m if isinstance(m, str) else m[0]
            contact_lines.append(f"{label}: {value}")
    return "\n".join(list(dict.fromkeys(contact_lines)))


def detect_sections(full_text: str) -> dict:
    lines = full_text.split("\n")
    full_lower = full_text.lower()

    sections = {
        "headline": detect_headline(lines),
        "about": "",
        "experience": "",
        "education": "",
        "skills": "",
        "projects": "",
        "certifications": "",
        "contact": detect_contacts(full_text)
    }

    current = None
    for line in lines:
        clean = line.strip()
        if not clean:
            continue

        # Detect named section headers
        for sec, pattern in SECTION_HEADERS.items():
            if re.fullmatch(pattern, clean, re.IGNORECASE):
                current = sec
                continue

        # Auto-assign summary if large text block before education/experience
        if current is None and len(clean.split()) > 12:
            sections["about"] += clean + "\n"
            continue

        if current:
            sections[current] += clean + "\n"

    # Cleanup whitespace
    for key in sections:
        sections[key] = sections[key].strip()

    return sections
