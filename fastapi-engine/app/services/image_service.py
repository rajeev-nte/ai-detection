"""
image_service.py
────────────────
HuggingFace Inference API se image detect karta hai.
Model: rajeevkumar75/truesource-image-detector (ResNet18)
Labels: fake | real
"""
import httpx
from PIL import Image
import io
from app.services.model_loader import IMAGE_API_URL, HEADERS, IMAGE_MODEL_ID
from app.models.schemas import ImageDetectionResponse


async def run_image_detection(image_bytes: bytes) -> ImageDetectionResponse:
    # PIL se dimensions lo
    pil_img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    width, height = pil_img.size

    # HF Image API ko raw image bytes chahiye
    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(
            IMAGE_API_URL,
            headers={**HEADERS, "Content-Type": "application/octet-stream"},
            content=image_bytes,
        )

    if response.status_code == 503:
        raise RuntimeError(
            "Model abhi load ho raha hai HuggingFace pe. "
            "20-30 seconds baad dobara try karo."
        )

    if response.status_code != 200:
        raise RuntimeError(
            f"HuggingFace API error {response.status_code}: {response.text}"
        )

    # Response format:
    # [{"label": "fake", "score": 0.89}, {"label": "real", "score": 0.11}]
    results = response.json()

    label_map = {item["label"].lower(): item["score"] for item in results}

    ai_prob   = label_map.get("fake", label_map.get("ai",        0.5))
    real_prob = label_map.get("real", label_map.get("human", 1 - ai_prob))
    confidence = max(ai_prob, real_prob)
    label      = "AI Generated" if ai_prob > 0.5 else "Real"

    return ImageDetectionResponse(
        label            = label,
        ai_probability   = round(ai_prob,    4),
        real_probability = round(real_prob,  4),
        confidence       = round(confidence, 4),
        model_used       = IMAGE_MODEL_ID,
        width            = width,
        height           = height,
    )
