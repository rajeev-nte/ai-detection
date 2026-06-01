"""
model_loader.py
───────────────
Sirf HF API URLs aur token store karta hai.
Koi model download nahi hota — seedha HuggingFace Inference API call hoti hai.
"""
import os
from dotenv import load_dotenv

load_dotenv()

HF_API_TOKEN   = os.getenv("HF_API_TOKEN", "")
TEXT_MODEL_ID  = os.getenv("TEXT_MODEL_ID",  "rajeevkumar75/truesource-text-model")
IMAGE_MODEL_ID = os.getenv("IMAGE_MODEL_ID", "rajeevkumar75/truesource-image-detector")

HF_BASE_URL = "https://api-inference.huggingface.co/models"

TEXT_API_URL  = f"{HF_BASE_URL}/{TEXT_MODEL_ID}"
IMAGE_API_URL = f"{HF_BASE_URL}/{IMAGE_MODEL_ID}"

HEADERS = {"Authorization": f"Bearer {HF_API_TOKEN}"}
