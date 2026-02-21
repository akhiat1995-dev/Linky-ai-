"""
Chunker for LinkedIn Profile Sections
------------------------------------
Takes each detected section and splits it into manageable chunks.
This helps analysis remain controlled while keeping token cost low.
"""

def chunk_text(text: str, max_chars: int = 1000) -> list:
    """
    Splits a long string into chunks based on max character size.
    """
    chunks = []
    text = text.strip()

    if not text:
        return chunks

    for i in range(0, len(text), max_chars):
        chunk = text[i:i + max_chars].strip()
        if chunk:
            chunks.append(chunk)
    
    return chunks


def chunk_sections(sections: dict) -> dict:
    """
    Takes a dictionary of sections and returns a new dictionary
    where each section contains a list of chunks:
    {
      "about": [{ "text": "..." }, { "text": "..." }],
      "experience": [...]
    }
    """

    chunked = {}
    for section, content in sections.items():
        if not content or not content.strip():
            chunked[section] = []
        else:
            chunks = chunk_text(content)
            chunked[section] = [{"text": c} for c in chunks]

    return chunked
