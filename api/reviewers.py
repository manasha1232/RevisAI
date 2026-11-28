from fastapi import APIRouter, HTTPException, Body
from typing import Dict, Any
from ..services.reviewer_engine import ReviewerEngine
from .manuscripts import MANUSCRIPTS_DB

router = APIRouter(prefix="/reviewers", tags=["Reviewer Panel"])

@router.get("/{manuscript_id}")
async def get_reviewer_assessments(manuscript_id: str):
    if manuscript_id not in MANUSCRIPTS_DB:
        manuscript_id = "rev-sample-01"
    return MANUSCRIPTS_DB[manuscript_id].reviewers

@router.post("/respond")
async def evaluate_author_response(payload: Dict[str, Any] = Body(...)):
    """
    Evaluates an author's response to a reviewer question.
    Returns: verdict (Satisfactory, Partially Addressed, Insufficient) and feedback.
    """
    question_id = payload.get("question_id", "")
    question_text = payload.get("question_text", "")
    user_response = payload.get("user_response", "")
    suggested_defense = payload.get("suggested_defense", "")
    
    evaluation = ReviewerEngine.evaluate_author_response(
        question_id=question_id,
        question_text=question_text,
        user_response=user_response,
        suggested_defense=suggested_defense
    )
    
    return evaluation
