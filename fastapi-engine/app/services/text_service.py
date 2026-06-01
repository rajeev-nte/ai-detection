"""
text_service.py — HuggingFace Inference API using requests
"""
import requests
from app.services.model_loader import TEXT_API_URL, HEADERS, TEXT_MODEL_ID
from app.models.schemas import TextDetectionResponse

async def run_text_detection(text: str) -> TextDetectionResponse:
    payload = {"inputs": text}

    print(f"[text_service] Calling: {TEXT_API_URL}")
    print(f"[text_service] Headers: {HEADERS}")

    try:
        # Standard synchronous requests library ko use kar rahe hain connection failures se bachne ke liye
        response = requests.post(TEXT_API_URL, headers=HEADERS, json=payload, timeout=30.0)
    except requests.exceptions.ConnectionError:
        raise RuntimeError("getaddrinfo failed: Aapka internet connection chalu hai? HuggingFace server tak request nahi pahonch pa rahi hai. Ek baar check karein ya koi VPN chalu ho to use band karein.")

    print(f"[text_service] Status: {response.status_code}")
    print(f"[text_service] Raw response: {response.text}")

    if response.status_code == 503:
        raise RuntimeError("Model load ho raha hai HF pe. 30 sec baad retry karo.")

    if response.status_code == 401:
        raise RuntimeError("HF_API_TOKEN invalid hai ya .env mein set nahi hua.")

    if response.status_code == 404:
        raise RuntimeError(f"Model nahi mila HuggingFace pe: {TEXT_API_URL}")

    if response.status_code != 200:
        raise RuntimeError(f"HuggingFace API error {response.status_code}: {response.text}")

    raw = response.json()
    print(f"[text_service] Parsed JSON: {raw}")

    if isinstance(raw, list):
        results = raw[0] if isinstance(raw[0], list) else raw
    elif isinstance(raw, dict):
        results = [raw]
    else:
        raise RuntimeError(f"Unexpected HF response: {raw}")

    # Your model label format handling (LABEL_1 = AI, LABEL_0 = Real)
    label_map = {item["label"].lower(): item["score"] for item in results}
    
    ai_prob = label_map.get("label_1", label_map.get("ai", label_map.get("fake", 0.0)))
    real_prob = label_map.get("label_0", label_map.get("human", label_map.get("real", 0.0)))

    if ai_prob == 0.0 and real_prob == 0.0:
        ai_prob = 0.5
        real_prob = 0.5

    confidence = max(ai_prob, real_prob)
    label = "AI Generated" if ai_prob > real_prob else "Real"

    return TextDetectionResponse(
        label            = label,
        ai_probability   = round(ai_prob,    4),
        real_probability = round(real_prob,  4),
        confidence       = round(confidence, 4),
        model_used       = TEXT_MODEL_ID,
        word_count       = len(text.split()),
    )