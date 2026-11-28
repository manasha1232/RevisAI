export interface ResearchContext {
  title: string;
  abstract: string;
  research_problem: string;
  research_objectives: string[];
  literature_review_summary: string;
  research_gap: string;
  proposed_methodology: string;
  datasets_used: string[];
  experimental_setup: string;
  evaluation_metrics: string[];
  key_results_summary: string;
  claimed_contributions: string[];
  conclusion: string;
  relational_graph: {
    id: string;
    stage: string;
    title: string;
    description: string;
    status: string;
    next?: string | null;
  }[];
  missing_context_flags: string[];
}

export interface ExtractedFigureInfo {
  figure_id: string;
  figure_number: string;
  title: string;
  caption: string;
  page_number: number;
  image_url: string;
  figure_type: string;
  axis_labels: { x?: string | null; y?: string | null };
  units_detected: { x?: string | null; y?: string | null };
  scale_integrity: string;
  readability_score: number;
  claims_supported: string[];
  findings: {
    type: string;
    severity: string;
    title: string;
    description: string;
  }[];
  confidence: number;
}

export interface ExperimentalVerification {
  table_id: string;
  table_title: string;
  page_number: number;
  models_compared: string[];
  metrics: string[];
  proposed_model: string;
  strongest_baseline: string;
  reported_improvement: string;
  verified_percentage_point_diff: number;
  mathematical_consistency: boolean;
  statistical_significance_reported: boolean;
  missing_statistical_tests: string[];
  reproducibility_notes: string[];
  anomalies_detected: string[];
}

export interface ReviewerQuestion {
  question_id: string;
  question_text: string;
  section_reference: string;
  page_number: number;
  severity: string;
  evidence_from_text: string;
  suggested_defense: string;
  user_response?: string | null;
  response_verdict?: string | null;
  response_feedback?: string | null;
}

export interface ReviewerAssessment {
  reviewer_id: string;
  reviewer_role: string;
  persona_title: string;
  overall_recommendation: string;
  summary_evaluation: string;
  major_concerns: string[];
  minor_concerns: string[];
  questions: ReviewerQuestion[];
}

export interface PublicationReadinessCategory {
  category: string;
  score: number;
  benchmark_average: number;
  weight: number;
  status: string;
  strengths: string[];
  weaknesses: string[];
  action_items: string[];
}

export interface PublicationReadiness {
  overall_score: number;
  classification: string;
  executive_verdict: string;
  categories: PublicationReadinessCategory[];
  critical_blockers: string[];
  recommended_target_venues: string[];
}

export interface FindingItem {
  finding_id: string;
  title: string;
  category: string;
  severity: 'Critical' | 'Major' | 'Minor' | 'Informational';
  explanation: string;
  supporting_evidence: string;
  page_reference: number;
  suggested_improvement: string;
  confidence: number;
}

export interface FullManuscriptEvaluation {
  manuscript_id: string;
  filename: string;
  title: string;
  domain: string;
  uploaded_at: string;
  status: string;
  page_count: number;
  context: ResearchContext;
  findings: FindingItem[];
  figures: ExtractedFigureInfo[];
  experimental_results: ExperimentalVerification[];
  reviewers: ReviewerAssessment[];
  readiness: PublicationReadiness;
}

// Track 02: Synthetic Benchmark Types
export interface BenchmarkQuestion {
  question_id: string;
  figure_id: string;
  question_type: string;
  question_text: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ground_truth_answer: string;
  ground_truth_numeric?: number | null;
  tolerance?: number | null;
  verification_logic: string;
}

export interface ModelEvaluationResult {
  model_name: string;
  status: 'evaluated' | 'api_key_required' | 'error' | 'pending';
  overall_accuracy: number;
  numerical_accuracy: number;
  defect_detection_accuracy: number;
  reasoning_accuracy: number;
  latency_ms: number;
  question_results: {
    question_id: string;
    question_text?: string;
    difficulty?: string;
    model_response?: string;
    ground_truth?: string;
    is_correct?: boolean;
    numerical_match?: boolean;
    defect_match?: boolean;
    note?: string;
  }[];
  common_failure_patterns: string[];
}

export interface BenchmarkTask {
  task_id: string;
  title: string;
  figure_url: string;
  dataset_type: string;
  defect_applied: string;
  defect_metadata: {
    defect_type: string;
    is_defective: boolean;
    description: string;
    injected_anomalies: Record<string, any>;
  };
  raw_data_summary: {
    type: string;
    keys: string[];
  };
  questions: BenchmarkQuestion[];
  model_evaluations: ModelEvaluationResult[];
  created_at: string;
}

// Private Session Types (New Major Feature)
export interface PrivateSessionCreateRequest {
  duration_minutes: number;
  domain: string;
  analysis_depth: string;
  enabled_features: string[];
}

export interface PrivateSessionMetadata {
  session_id: string;
  display_id: string;
  token: string;
  session_url: string;
  created_at: string;
  expires_at: string;
  remaining_seconds: number;
  duration_minutes: number;
  enabled_features: string[];
  domain: string;
  status: 'active' | 'expired' | 'terminated';
  resource_allocation: {
    cpu_cores: number;
    memory_limit: string;
    ephemeral_storage_limit: string;
    isolation_container: string;
    model_serving: string;
  };
  isolation_mode: string;
  has_manuscript: boolean;
  manuscript_filename?: string | null;
  manuscript_title?: string | null;
}

export interface PrivateCleanupReport {
  session_id: string;
  display_id: string;
  terminated_at: string;
  files_destroyed_count: number;
  bytes_wiped: number;
  ephemeral_directory_purged: boolean;
  tokens_revoked: boolean;
  status: 'destroyed';
  guarantee_statement: string;
}

export interface PrivateReviewResponse {
  question: string;
  answer: string;
  supporting_sections: string[];
  confidence: number;
}
