from fastapi import APIRouter, HTTPException, UploadFile, File, Body, Path, Query
from typing import Dict, Any, Optional
from ..schemas.private_session import (
    PrivateSessionCreateRequest,
    PrivateSessionMetadata,
    PrivateEvaluationStatus,
    PrivateReviewRequest,
    PrivateReviewResponse,
    PrivateCleanupReport
)
from ..services.session_manager import PrivateSessionManager

router = APIRouter(prefix="/private-sessions", tags=["REVISAI Private Sessions"])

@router.post("", response_model=PrivateSessionMetadata)
async def create_private_session(req: PrivateSessionCreateRequest):
    """
    Provisions a new isolated, ephemeral private evaluation session.
    Generates an unguessable cryptographic token and session URL.
    """
    metadata = PrivateSessionManager.create_session(req)
    return metadata

@router.get("/{token}", response_model=PrivateSessionMetadata)
async def get_private_session(token: str = Path(..., description="Secure session access token")):
    """
    Returns non-sensitive session status, remaining seconds, and feature configuration.
    Enforces automatic expiration.
    """
    meta = PrivateSessionManager.get_session_by_token(token)
    if not meta:
        raise HTTPException(
            status_code=404,
            detail="Private session not found or has expired. All ephemeral files were deleted."
        )
    return meta

@router.post("/{token}/upload")
async def upload_private_manuscript(
    token: str = Path(...),
    file: UploadFile = File(...)
):
    """
    Uploads a research manuscript into the session's isolated ephemeral storage.
    Files are never stored in REVISAI's permanent database or permanent cloud storage.
    """
    meta = PrivateSessionManager.get_session_by_token(token)
    if not meta:
        raise HTTPException(status_code=403, detail="Session expired or invalid token.")

    file_bytes = await file.read()
    try:
        eval_data = PrivateSessionManager.process_manuscript(token, file_bytes, file.filename)
        return {
            "status": "uploaded_and_evaluated",
            "filename": file.filename,
            "session_id": meta.display_id,
            "page_count": eval_data["page_count"],
            "title": eval_data["title"],
            "evaluation": eval_data
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process manuscript: {str(e)}")

@router.get("/{token}/evaluation-status")
async def get_evaluation_status(token: str = Path(...)):
    """
    Returns the evaluation data and findings for the private manuscript.
    """
    record = PrivateSessionManager.get_session_record(token)
    if not record:
        raise HTTPException(status_code=404, detail="Session not found or expired.")

    if not record["has_manuscript"] or not record["evaluation_data"]:
        return {
            "has_manuscript": False,
            "is_completed": False,
            "message": "No manuscript uploaded to this session yet."
        }

    return {
        "has_manuscript": True,
        "is_completed": True,
        "evaluation": record["evaluation_data"]
    }

@router.post("/{token}/review", response_model=PrivateReviewResponse)
async def private_followup_question(
    token: str = Path(...),
    req: PrivateReviewRequest = Body(...)
):
    """
    Answers targeted researcher questions regarding the evaluated private manuscript.
    """
    try:
        response = PrivateSessionManager.answer_review_question(token, req.question)
        return response
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))

@router.post("/{token}/report/{report_format}")
async def generate_private_report(
    token: str = Path(...),
    report_format: str = Path(..., description="pdf or docx")
):
    """
    Compiles an ephemeral evaluation report in PDF or DOCX format inside the session container.
    Notice: The report is purged upon session termination.
    """
    if report_format not in ["pdf", "docx"]:
        raise HTTPException(status_code=400, detail="Supported formats: pdf, docx")

    try:
        report_info = PrivateSessionManager.generate_ephemeral_report(token, report_format)
        return report_info
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))

@router.post("/{token}/extend", response_model=PrivateSessionMetadata)
async def extend_private_session(
    token: str = Path(...),
    additional_minutes: int = Query(30, description="Additional minutes (default: 30)")
):
    """
    Requests a session duration extension (+30m, capped at 3 hours total).
    """
    success, message, meta = PrivateSessionManager.extend_session(token, additional_minutes)
    if not success or not meta:
        raise HTTPException(status_code=400, detail=message)
    return meta

@router.delete("/{token}", response_model=PrivateCleanupReport)
async def terminate_private_session(token: str = Path(...)):
    """
    Explicitly destroys the private session, overwrites & deletes ephemeral files,
    revokes the token, and returns a non-sensitive cryptographic proof of cleanup.
    """
    report = PrivateSessionManager.terminate_session(token, reason="User initiated destruction")
    return report

@router.get("/cleanup-status/{session_id}", response_model=PrivateCleanupReport)
async def get_cleanup_status(session_id: str = Path(...)):
    """
    Retrieves the post-deletion cleanup audit log for a destroyed session.
    """
    audit = PrivateSessionManager.get_cleanup_status(session_id)
    if not audit:
        raise HTTPException(status_code=404, detail="No cleanup record found for this session ID.")
    return audit
