import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "REVISAI"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    STATIC_DIR: str = os.path.join(os.path.dirname(__file__), "static")
    SYNTHETIC_DIR: str = os.path.join(os.path.dirname(__file__), "static", "synthetic_figures")
    REPORTS_DIR: str = os.path.join(os.path.dirname(__file__), "static", "reports")
    UPLOADS_DIR: str = os.path.join(os.path.dirname(__file__), "static", "uploads")
    PRIVATE_SESSIONS_DIR: str = os.path.join(os.path.dirname(__file__), "static", "private_sessions")
    
    # Optional API Keys
    GEMINI_API_KEY: str = os.environ.get("GEMINI_API_KEY", "")
    OPENAI_API_KEY: str = os.environ.get("OPENAI_API_KEY", "")
    
    class Config:
        arbitrary_types_allowed = True

settings = Settings()

# Ensure directories exist
os.makedirs(settings.SYNTHETIC_DIR, exist_ok=True)
os.makedirs(settings.REPORTS_DIR, exist_ok=True)
os.makedirs(settings.UPLOADS_DIR, exist_ok=True)
os.makedirs(settings.PRIVATE_SESSIONS_DIR, exist_ok=True)
