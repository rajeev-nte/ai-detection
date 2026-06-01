from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.video_service import run_video_detection
from app.models.schemas import VideoDetectionResponse

router = APIRouter()

ALLOWED_TYPES = {"video/mp4", "video/mpeg", "video/quicktime", "video/webm"}
MAX_SIZE_MB = 100

@router.post("/video", response_model=VideoDetectionResponse)
async def detect_video(file: UploadFile = File(...)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail=f"Unsupported type: {file.content_type}. MP4/WebM/MOV allowed hai.")
    try:
        video_bytes = await file.read()
        if len(video_bytes) > MAX_SIZE_MB * 1024 * 1024:
            raise HTTPException(status_code=413, detail=f"Video bahut bada hai. Max {MAX_SIZE_MB}MB.")
        return await run_video_detection(video_bytes)
    except NotImplementedError as e:
        raise HTTPException(status_code=501, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
