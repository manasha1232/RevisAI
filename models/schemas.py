from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any
from datetime import datetime

# --- Manuscript & Evaluation Schemas ---

class ManuscriptUploadResponse(BaseModel):
    id: str
    filename: str
    title: str
    page_count: int
    upload_timestamp: datetime
    status: str
    message: str

class ResearchContext(BaseModel):
    title: str
    abstract: str
    research_problem: str
    research_objectives: List[str]
    literature_review_summary: str
    research_gap: str
    proposed_methodology: str
    datasets_used: List[str]
    experimental_setup: str
    evaluation_metrics: List[str]
    key_results_summary: str
    claimed_contributions: List[str]
    conclusion: str
    relational_graph: List[Dict[str, Any]]
    missing_context_flags: List[str]

class ExtractedFigureInfo(BaseModel):
    figure_id: str
    figure_number: str
    title: str
    caption: str
    page_number: int
    image_url: str
    figure_type: str # line_graph, bar_chart, scatter_plot, confusion_matrix, etc.
    axis_labels: Dict[str, Optional[str]]
    units_detected: Dict[str, Optional[str]]
    scale_integrity: str # valid, suspicious_zero, truncated, non_linear
    readability_score: float # 0 - 100
    claims_supported: List[str]
    findings: List[Dict[str, Any]]
    confidence: float

class ExperimentalVerification(BaseModel):
    table_id: str
    table_title: str
    page_number: int
    models_compared: List[str]
    metrics: List[str]
    proposed_model: str
    strongest_baseline: str
    reported_improvement: str
    verified_percentage_point_diff: float
    mathematical_consistency: bool
    statistical_significance_reported: bool
    missing_statistical_tests: List[str]
    reproducibility_notes: List[str]
    anomalies_detected: List[str]

class ReviewerQuestion(BaseModel):
    question_id: str
    question_text: str
    section_reference: str
    page_number: int
    severity: str # Major, Minor, Critical
    evidence_from_text: str
    suggested_defense: str
    user_response: Optional[str] = None
    response_verdict: Optional[str] = None # Satisfactory, Partially Addressed, Insufficient, Unaddressed
    response_feedback: Optional[str] = None

class ReviewerAssessment(BaseModel):
    reviewer_id: str
    reviewer_role: str # Methodology Specialist, Experimental Specialist, Contribution Specialist
    persona_title: str
    overall_recommendation: str # Accept, Minor Revision, Major Revision, Reject
    summary_evaluation: str
    major_concerns: List[str]
    minor_concerns: List[str]
    questions: List[ReviewerQuestion]

class PublicationReadinessCategory(BaseModel):
    category: str
    score: int # 0 - 100
    benchmark_average: int
    weight: float
    status: str # Strong, Adequate, Needs Revision, Critical Gap
    strengths: List[str]
    weaknesses: List[str]
    action_items: List[str]

class PublicationReadiness(BaseModel):
    overall_score: int # 0 - 100
    classification: str # Ready after minor improvements, Minor revision recommended, Major revision recommended, Significant research gaps identified
    executive_verdict: str
    categories: List[PublicationReadinessCategory]
    critical_blockers: List[str]
    recommended_target_venues: List[str]

class FindingItem(BaseModel):
    finding_id: str
    title: str
    category: str # Methodology, Figures, Results, Writing, Reproducibility
    severity: str # Critical, Major, Minor, Informational
    explanation: str
    supporting_evidence: str
    page_reference: int
    suggested_improvement: str
    confidence: float

class FullManuscriptEvaluation(BaseModel):
    manuscript_id: str
    filename: str
    title: str
    domain: str
    uploaded_at: str
    status: str
    page_count: int
    context: ResearchContext
    findings: List[FindingItem]
    figures: List[ExtractedFigureInfo]
    experimental_results: List[ExperimentalVerification]
    reviewers: List[ReviewerAssessment]
    readiness: PublicationReadiness

# --- Synthetic Benchmark (Track 02: Visual Task Factory) Schemas ---

class SyntheticDatasetSpec(BaseModel):
    dataset_type: str # model_accuracy, training_loss, ablation_study, roc_curves, confusion_matrix
    num_series: int = 4
    num_points: int = 50
    noise_level: float = 0.05
    domain: str = "computer_vision"
    custom_seed: Optional[int] = None

class DefectType(BaseModel):
    defect_type: str # correct, missing_axis_labels, missing_units, misleading_y_scale, incorrect_legend, inconsistent_plotted_values, overlapping_curves, poor_visual_readability
    severity: str
    description: str
    ground_truth_details: Dict[str, Any]

class BenchmarkQuestion(BaseModel):
    question_id: str
    figure_id: str
    question_type: str # value_lookup, trend_reasoning, defect_identification, claim_verification, comparison
    question_text: str
    difficulty: str # Easy, Medium, Hard
    ground_truth_answer: str
    ground_truth_numeric: Optional[float] = None
    tolerance: Optional[float] = None
    verification_logic: str # Description of deterministic formula used to calculate answer

class ModelEvaluationResult(BaseModel):
    model_name: str # e.g. "Gemini 1.5 Pro / Flash", "GPT-4o Vision", "Claude 3.5 Sonnet", "RevisAI Vision Baseline"
    status: str # evaluated, error, pending
    overall_accuracy: float # 0 - 100
    numerical_accuracy: float
    defect_detection_accuracy: float
    reasoning_accuracy: float
    latency_ms: float
    question_results: List[Dict[str, Any]]
    common_failure_patterns: List[str]

class BenchmarkTask(BaseModel):
    task_id: str
    title: str
    figure_url: str
    dataset_type: str
    defect_applied: str
    defect_metadata: Dict[str, Any]
    raw_data_summary: Dict[str, Any]
    questions: List[BenchmarkQuestion]
    model_evaluations: List[ModelEvaluationResult]
    created_at: str
