from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any
from datetime import datetime

class PrivateSessionCreateRequest(BaseModel):
    duration_minutes: int = Field(60, description="Session duration in minutes: 30, 60, or 120")
    domain: str = Field("Computer Science / AI", description="Research domain")
    analysis_depth: str = Field("Comprehensive Academic Audit", description="Analysis rigor")
    enabled_features: List[str] = Field(
        default_factory=lambda: [
            "research_context",
            "methodology_evaluation",
            "figure_analysis",
            "experimental_verification",
            "reviewer_simulation",
            "publication_readiness"
        ]
    )

class PrivateSessionMetadata(BaseModel):
    session_id: str
    display_id: str
    token: str
    session_url: str
    created_at: str
    expires_at: str
    remaining_seconds: int
    duration_minutes: int
    enabled_features: List[str]
    domain: str
    status: str # "active", "expired", "terminated"
    resource_allocation: Dict[str, Any]
    isolation_mode: str
    has_manuscript: bool
    manuscript_filename: Optional[str] = None
    manuscript_title: Optional[str] = None

class PrivateEvaluationStatus(BaseModel):
    is_processing: bool = False
    current_stage: str = ""
    progress_pct: int = 0
    is_completed: bool = False
    error: Optional[str] = None

class PrivateReviewRequest(BaseModel):
    question: str

class PrivateReviewResponse(BaseModel):
    question: str
    answer: str
    supporting_sections: List[str]
    confidence: float

class PrivateCleanupReport(BaseModel):
    session_id: str
    display_id: str
    terminated_at: str
    files_destroyed_count: int
    bytes_wiped: int
    ephemeral_directory_purged: bool
    tokens_revoked: bool
    status: str # "destroyed"
    guarantee_statement: str
