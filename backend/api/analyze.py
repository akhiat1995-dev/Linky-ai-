import json
import os
from datetime import datetime
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import FileResponse
from core.pdf_extractor import extract_text_from_pdf
from agents.structure_agent import extract_structure
from agents.analyzer_agent import analyze_sections
from agents.report_agent import generate_final_report
from agents.matching_agent import match_profile
from scoring.scorer import calculate_scores
from utils.pdf_generator import generate_report_pdf
from objectives import OBJECTIVES, DEFAULT_OBJECTIVE
# from core.section_detector import detect_sections  # Replaced by Agent 0
# from utils.name_extractor import extract_candidate_name # Replaced by Agent 0

router = APIRouter(
    tags=["Analyze Profile"]
)

HISTORY_FILE = "data/history.json"
os.makedirs("data", exist_ok=True)

def save_to_history(entry: dict):
    history = []
    if os.path.exists(HISTORY_FILE):
        try:
            with open(HISTORY_FILE, "r", encoding="utf-8") as f:
                history = json.load(f)
        except:
            history = []
    
    history.insert(0, entry) # Add to the beginning
    # Keep only the last 20 analyses
    history = history[:20]
    
    with open(HISTORY_FILE, "w", encoding="utf-8") as f:
        json.dump(history, f, indent=2, ensure_ascii=False)

@router.post("/analyze-profile")
async def analyze_profile(pdf: UploadFile = File(...), objective: str = Form(DEFAULT_OBJECTIVE)):
    # validate objective
    if objective not in OBJECTIVES:
        objective = DEFAULT_OBJECTIVE

    # 1) Read PDF file
    binary_data = await pdf.read()
    extracted_text = extract_text_from_pdf(binary_data)

    # 1.5) Extract Name and Sections using Agent 0 (LLM)
    structure = extract_structure(extracted_text)
    candidate_name = structure.get("candidate_name", "Unknown Candidate")
    sections = structure.get("sections", {})

    # 3) Chunk each section into manageable parts
    # Ensure chunk_sections exists and works with the new 'sections' format
    from core.chunker import chunk_sections
    chunks = chunk_sections(sections)

    # 4) Analyze ALL sections at once (optimized for token usage)
    analysis_output = analyze_sections(chunks, objective=objective)

    # 5) Score sections based on analysis (with objective-specific weights)
    section_scores, global_score = calculate_scores(analysis_output, objective=objective)

    # 6) Generate final bilingual report
    final_report = generate_final_report(section_scores, global_score, analysis_output, objective=objective)

    # 7) Save to History
    history_entry = {
        "candidate_name": candidate_name,
        "objective": objective,
        "global_score": global_score,
        "section_scores": section_scores,
        "analysis_results": analysis_output,
        "raw_sections": sections,  # Include original text
        "report": final_report,
        "timestamp": datetime.now().isoformat(),
        "id": datetime.now().strftime("%Y%m%d%H%M%S")
    }
    save_to_history(history_entry)

    return {
        "candidate_name": candidate_name,
        "objective": objective,
        "global_score": global_score,
        "section_scores": section_scores,
        "analysis_results": analysis_output,
        "raw_sections": sections, # Include original text
        "report": final_report  # Returns {"english": "...", "french": "..."}
    }

@router.post("/match-profile")
async def match_profile_against_job(pdf: UploadFile = File(...), job_description: str = Form(...), objective: str = Form(DEFAULT_OBJECTIVE)):
    if objective not in OBJECTIVES:
        objective = DEFAULT_OBJECTIVE

    binary_data = await pdf.read()
    extracted_text = extract_text_from_pdf(binary_data)

    structure = extract_structure(extracted_text)
    candidate_name = structure.get("candidate_name", "Unknown")
    sections = structure.get("sections", {})

    result = match_profile(job_description, sections, objective=objective)

    return {
        "candidate_name": candidate_name,
        "objective": objective,
        "overall_match": result["overall_match"],
        "verdict": result["verdict"],
        "sections": result["sections"],
        "summary_en": result["summary_en"],
        "summary_fr": result["summary_fr"],
        "raw_sections": sections,
    }

@router.get("/history")
async def get_history():
    if not os.path.exists(HISTORY_FILE):
        return []
    try:
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except:
        return []

@router.delete("/history")
async def clear_history():
    """Clear all history entries."""
    with open(HISTORY_FILE, "w", encoding="utf-8") as f:
        json.dump([], f)
    return {"message": "History cleared"}

@router.delete("/history/{item_id}")
async def delete_history_item(item_id: str):
    """Delete a specific history entry by ID."""
    if not os.path.exists(HISTORY_FILE):
        return {"message": "History empty"}
    
    try:
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            history = json.load(f)
        
        # Filter out the item with the given ID
        new_history = [item for item in history if item.get("id") != item_id]
        
        with open(HISTORY_FILE, "w", encoding="utf-8") as f:
            json.dump(new_history, f, indent=2, ensure_ascii=False)
            
        return {"message": f"Item {item_id} deleted"}
    except Exception as e:
        return {"error": str(e)}

@router.get("/download-pdf/{item_id}/{lang}")
async def download_report_pdf(item_id: str, lang: str):
    """Generate and return a PDF report for a specific analysis."""
    if not os.path.exists(HISTORY_FILE):
        raise HTTPException(status_code=404, detail="History file not found")
        
    try:
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            history = json.load(f)
            
        # Find the analysis entry
        entry = next((item for item in history if item.get("id") == item_id), None)
        if not entry:
            raise HTTPException(status_code=404, detail="Analysis not found")
            
        # Create temp path for PDF
        os.makedirs("temp", exist_ok=True)
        pdf_filename = f"report_{item_id}_{lang}.pdf"
        pdf_path = os.path.join("temp", pdf_filename)
        
        # Generate the PDF
        generate_report_pdf(entry, lang, pdf_path)
        
        return FileResponse(
            path=pdf_path,
            filename=f"Linky_Analysis_{entry.get('candidate_name', 'Report')}_{lang}.pdf",
            media_type='application/pdf'
        )
    except Exception as e:
        print(f"[ERROR] PDF Download failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))
