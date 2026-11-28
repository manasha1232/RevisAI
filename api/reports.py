from fastapi import APIRouter, HTTPException
from ..services.report_generator import ReportGenerator
from .manuscripts import MANUSCRIPTS_DB

router = APIRouter(prefix="/reports", tags=["Report Generation"])

@router.post("/export/pdf/{manuscript_id}")
async def export_pdf_report(manuscript_id: str):
    if manuscript_id not in MANUSCRIPTS_DB:
        manuscript_id = "rev-sample-01"
    paper = MANUSCRIPTS_DB[manuscript_id]
    
    url = ReportGenerator.generate_pdf_report(
        manuscript_id=paper.manuscript_id,
        title=paper.title,
        readiness_score=paper.readiness.overall_score,
        classification=paper.readiness.classification
    )
    return {"url": url, "format": "pdf", "filename": url.split("/")[-1]}

@router.post("/export/docx/{manuscript_id}")
async def export_docx_report(manuscript_id: str):
    if manuscript_id not in MANUSCRIPTS_DB:
        manuscript_id = "rev-sample-01"
    paper = MANUSCRIPTS_DB[manuscript_id]
    
    url = ReportGenerator.generate_docx_report(
        manuscript_id=paper.manuscript_id,
        title=paper.title,
        readiness_score=paper.readiness.overall_score,
        classification=paper.readiness.classification
    )
    return {"url": url, "format": "docx", "filename": url.split("/")[-1]}
