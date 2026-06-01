"""
video_service.py
────────────────
Video ke frames pe Image Inference API call karta hai.
Har 2 second mein 1 frame → average score.
"""
import httpx
import cv2
import numpy as np
import tempfile
import os
from PIL import Image
import io
from app.services.model_loader import IMAGE_API_URL, HEADERS, IMAGE_MODEL_ID
from app.models.schemas import VideoDetectionResponse

SAMPLE_EVERY_N_SECONDS = 2
MAX_FRAMES = 20


async def run_video_detection(video_bytes: bytes) -> VideoDetectionResponse:
    with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as tmp:
        tmp.write(video_bytes)
        tmp_path = tmp.name

    try:
        cap = cv2.VideoCapture(tmp_path)
        if not cap.isOpened():
            raise ValueError("Video open nahi hua. Format check karo.")

        fps          = cap.get(cv2.CAP_PROP_FPS) or 25.0
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        duration     = total_frames / fps

        step          = max(1, int(fps * SAMPLE_EVERY_N_SECONDS))
        frame_indices = list(range(0, total_frames, step))[:MAX_FRAMES]

        ai_scores = []

        async with httpx.AsyncClient(timeout=30.0) as client:
            for idx in frame_indices:
                cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
                ret, bgr = cap.read()
                if not ret:
                    continue

                # BGR → JPEG bytes
                pil_frame = Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))
                buf = io.BytesIO()
                pil_frame.save(buf, format="JPEG", quality=85)
                frame_bytes = buf.getvalue()

                # HF API call per frame
                resp = await client.post(
                    IMAGE_API_URL,
                    headers={**HEADERS, "Content-Type": "application/octet-stream"},
                    content=frame_bytes,
                )

                if resp.status_code == 200:
                    results   = resp.json()
                    label_map = {r["label"].lower(): r["score"] for r in results}
                    ai_prob   = label_map.get("fake", label_map.get("ai", 0.5))
                    ai_scores.append(ai_prob)

        cap.release()

    finally:
        os.unlink(tmp_path)

    avg_ai   = float(np.mean(ai_scores)) if ai_scores else 0.5
    avg_real = 1.0 - avg_ai
    conf     = float(abs(avg_ai - 0.5) * 2)
    label    = "AI Generated" if avg_ai > 0.5 else "Real"

    return VideoDetectionResponse(
        label            = label,
        ai_probability   = round(avg_ai,   4),
        real_probability = round(avg_real, 4),
        confidence       = round(conf,     4),
        model_used       = f"{IMAGE_MODEL_ID} (frames)",
        duration_seconds = round(duration, 2),
        total_frames     = total_frames,
        analyzed_frames  = len(ai_scores),
    )
