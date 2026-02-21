from fastapi import APIRouter, UploadFile, File
import os, shutil

router = APIRouter()
UPLOAD_DIR = "uploads/temp_pdfs"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/")
async def upload_pdf(file: UploadFile = File(...)):
    path = f"{UPLOAD_DIR}/{file.filename}"
    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"status": "uploaded", "filename": file.filename}
