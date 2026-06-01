from pydantic import BaseModel
from typing import Optional

class DetectionResult(BaseModel):
    label: str               # "AI Generated" | "Real"
    ai_probability: float    # 0.0 – 1.0
    real_probability: float  # 0.0 – 1.0
    confidence: float        # 0.0 – 1.0
    model_used: str

class TextDetectionResponse(DetectionResult):
    word_count: int

class ImageDetectionResponse(DetectionResult):
    width: int
    height: int

class VideoDetectionResponse(DetectionResult):
    duration_seconds: float
    total_frames: int
    analyzed_frames: int

class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None