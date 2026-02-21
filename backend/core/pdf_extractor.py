import io
import fitz  # PyMuPDF


def extract_text_from_pdf(raw_binary: bytes) -> str:
    """
    Convert uploaded PDF binary into extracted text.
    Works with PDF saved from LinkedIn 'Save as PDF'.
    """
    text = ""
    pdf_stream = io.BytesIO(raw_binary)

    try:
        with fitz.open(stream=pdf_stream, filetype="pdf") as pdf:
            for page in pdf:
                page_text = page.get_text("text")
                if page_text:
                    text += page_text + "\n"
    except Exception as e:
        print(f"[ERROR] Failed to extract text: {e}")

    return text.strip()
