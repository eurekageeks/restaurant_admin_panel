from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse
import os, shutil

router = APIRouter(prefix="/api", tags=["Upload"])

UPLOAD_DIR = "backend/static/images"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    url = f"http://localhost:5000/static/images/{file.filename}"
    return JSONResponse({"url": url})
