from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.image_service import run_image_detection
from app.models.schemas import ImageDetectionResponse

router = APIRouter()

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}

@router.post("/image", response_model=ImageDetectionResponse)
async def detect_image(file: UploadFile = File(...)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail=f"Unsupported type: {file.content_type}. JPEG/PNG/WebP allowed hai.")
    try:
        image_bytes = await file.read()
        return await run_image_detection(image_bytes)
    except NotImplementedError as e:
        raise HTTPException(status_code=501, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
