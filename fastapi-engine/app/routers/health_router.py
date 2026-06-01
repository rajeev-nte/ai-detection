import httpx
from fastapi import APIRouter
from app.services.model_loader import TEXT_API_URL, IMAGE_API_URL, HEADERS

router = APIRouter()

@router.get("/health")
async def health():
    status = {}

    # Text model ping
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            r = await client.post(TEXT_API_URL, headers=HEADERS, json={"inputs": "test"})
        status["text_model"] = "ready " if r.status_code == 200 else f"loading ⏳ ({r.status_code})"
    except Exception as e:
        status["text_model"] = f"error  {str(e)[:40]}"

    # Image model ping
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            r = await client.post(IMAGE_API_URL,
                                  headers={**HEADERS, "Content-Type": "application/octet-stream"},
                                  content=b"test")
        status["image_model"] = "ready" if r.status_code in [200, 400] else f"loading ⏳ ({r.status_code})"
    except Exception as e:
        status["image_model"] = f"error {str(e)[:40]}"

    return {
        "gateway": "ok",
        "inference": "HuggingFace API (no local download)",
        "models": status,
    }