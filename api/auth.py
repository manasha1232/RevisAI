from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

router = APIRouter(prefix="/auth", tags=["Authentication & Onboarding"])

class AuthRequest(BaseModel):
    email: str
    password: str
    name: Optional[str] = "Dr. Manas Sharma"
    role: Optional[str] = "Research Scholar"
    domain: Optional[str] = "Computer Science & AI"

class AuthResponse(BaseModel):
    token: str
    user: dict

@router.post("/login", response_model=AuthResponse)
async def login(req: AuthRequest):
    return {
        "token": "revisai_academic_session_jwt_token_2026",
        "user": {
            "email": req.email,
            "name": req.name or "Dr. Manas Sharma",
            "role": req.role or "Research Scholar",
            "domain": req.domain or "Computer Science & AI",
            "institution": "Amrita Center for Computational Intelligence"
        }
    }

@router.post("/signup", response_model=AuthResponse)
async def signup(req: AuthRequest):
    return {
        "token": "revisai_academic_session_jwt_token_2026",
        "user": {
            "email": req.email,
            "name": req.name or "Dr. Manas Sharma",
            "role": req.role or "Research Scholar",
            "domain": req.domain or "Computer Science & AI",
            "institution": "Amrita Center for Computational Intelligence"
        }
    }

@router.get("/me")
async def get_current_user():
    return {
        "email": "manas.researcher@academic.edu",
        "name": "Dr. Manas Sharma",
        "role": "Research Scholar",
        "domain": "Computer Science & AI",
        "institution": "Amrita Center for Computational Intelligence",
        "total_manuscripts": 4,
        "completed_evaluations": 3,
        "critical_issues_resolved": 12
    }
