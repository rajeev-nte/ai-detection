from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import text_router, image_router, video_router, health_router
import uvicorn
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="AI Detector Engine",
    description="HuggingFace Inference API se text/image/video detect karta hai",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router.router)
app.include_router(text_router.router,  prefix="/detect", tags=["Text"])
app.include_router(image_router.router, prefix="/detect", tags=["Image"])
app.include_router(video_router.router, prefix="/detect", tags=["Video"])

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    # Environment check karne ke liye (.env file me ENV=production set kar sakte hain)
    env = os.getenv("ENV", "development") 
    
    if env == "production":
        # Production mode: reload=False aur timeout_keep_alive 180 seconds (3 mins) set hai
        uvicorn.run(
            "main:app", 
            host="0.0.0.0", 
            port=port, 
            reload=False, 
            timeout_keep_alive=180
        )
    else:
        # Development mode: reload=True chalega local testing ke liye
        uvicorn.run(
            "main:app", 
            host="0.0.0.0", 
            port=port, 
            reload=True
        )