from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from app.services.text_service import run_text_detection
from app.models.schemas import TextDetectionResponse
import traceback

router = APIRouter()

class TextInput(BaseModel):
    text: str

@router.post("/text", response_model=TextDetectionResponse)
async def detect_text(body: TextInput):
    if not body.text.strip():
        raise HTTPException(status_code=400, detail="Text empty nahi ho sakta.")
    if len(body.text) > 10000:
        raise HTTPException(status_code=400, detail="Max 10,000 characters allowed hain.")
    try:
        return await run_text_detection(body.text)
    except Exception as e:
        # Poora traceback terminal mein print karo
        traceback.print_exc()
        # Aur frontend ko bhi exact error bhejo
        raise HTTPException(status_code=500, detail=str(e))