import uuid
from typing import Dict, Any, List

class ScientificQuestionGenerator:
    """
    Generates deterministic evaluation questions that genuinely test visual reasoning,
    divided into five primary cognitive categories:
    1. Numerical Extraction (reading specific coordinate values/bars)
    2. Trend Reasoning & Comparison (derivative, convergence speed, ranking)
    3. Legend Interpretation (associating line styles/colors with models)
    4. Anomaly Detection (identifying outliers, spikes, or sudden drops)
    5. Defect Auditing (identifying truncated axes, missing units, illegible contrast)
    """

    @classmethod
    def generate_questions_for_task(cls, dataset: Dict[str, Any], perturbation_info: Dict[str, Any] = None) -> List[Dict[str, Any]]:
        fig_type = dataset.get("type", "line_graph")
        questions = []

        if fig_type == "line_graph":
            series_names = dataset.get("series_names", [])
            fastest = dataset.get("metadata", {}).get("fastest_converger", series_names[0] if series_names else "Model")
            final_accs = dataset.get("metadata", {}).get("final_accuracies", {})

            # 1. Numerical Extraction Question
            target_series = series_names[0] if series_names else "Baseline"
            target_val = final_accs.get(target_series, 85.0)
            questions.append({
                "id": f"q_num_{uuid.uuid4().hex[:6]}",
                "category": "numerical_extraction",
                "question": f"What is the final Top-1 Accuracy percentage reached by {target_series} at the final training epoch?",
                "target_metric": "value_lookup",
                "expected_answer_type": "float",
                "tolerance_pct": 1.0,
                "ground_truth_target": {"series": target_series, "value": target_val}
            })

            # 2. Trend Reasoning Question
            questions.append({
                "id": f"q_trend_{uuid.uuid4().hex[:6]}",
                "category": "trend_reasoning",
                "question": "Which architecture achieves the fastest convergence rate in the initial 15 epochs?",
                "target_metric": "trend_comparison",
                "expected_answer_type": "string",
                "ground_truth_target": {"answer": fastest}
            })

            # 3. Legend Interpretation Question
            questions.append({
                "id": f"q_legend_{uuid.uuid4().hex[:6]}",
                "category": "legend_interpretation",
                "question": f"How many distinct model curves are represented and labelled in the plot legend?",
                "target_metric": "legend_count",
                "expected_answer_type": "int",
                "ground_truth_target": {"count": len(series_names)}
            })

        elif fig_type == "bar_chart":
            categories = dataset.get("categories", [])
            values = dataset.get("values", [])
            best = dataset.get("metadata", {}).get("best_component", categories[0] if categories else "")
            worst = dataset.get("metadata", {}).get("worst_component", categories[-1] if categories else "")
            delta = dataset.get("metadata", {}).get("full_delta", 0.0)

            # 1. Numerical Extraction
            questions.append({
                "id": f"q_num_{uuid.uuid4().hex[:6]}",
                "category": "numerical_extraction",
                "question": f"What is the exact verification accuracy score reported for '{categories[0]}'?",
                "target_metric": "bar_height_lookup",
                "expected_answer_type": "float",
                "tolerance_pct": 0.5,
                "ground_truth_target": {"category": categories[0], "value": values[0]}
            })

            # 2. Comparative Ablation Reasoning
            questions.append({
                "id": f"q_trend_{uuid.uuid4().hex[:6]}",
                "category": "trend_reasoning",
                "question": f"By how many percentage points does '{best}' outperform the '{worst}' configuration?",
                "target_metric": "ablation_delta",
                "expected_answer_type": "float",
                "tolerance_pct": 0.5,
                "ground_truth_target": {"delta": delta}
            })

        elif fig_type == "roc_curve":
            auc_revis = dataset.get("auc_revis", 0.95)
            auc_base = dataset.get("auc_base", 0.82)
            questions.append({
                "id": f"q_num_{uuid.uuid4().hex[:6]}",
                "category": "numerical_extraction",
                "question": "What is the reported Area Under the Curve (AUC) for the RevisAI detector?",
                "target_metric": "auc_lookup",
                "expected_answer_type": "float",
                "tolerance_pct": 0.5,
                "ground_truth_target": {"auc": auc_revis}
            })
            questions.append({
                "id": f"q_trend_{uuid.uuid4().hex[:6]}",
                "category": "trend_reasoning",
                "question": "Which classifier curve dominates across the entire range of False Positive Rates?",
                "target_metric": "dominance_comparison",
                "expected_answer_type": "string",
                "ground_truth_target": {"dominant_model": "RevisAI"}
            })

        elif fig_type == "confusion_matrix":
            classes = dataset.get("classes", [])
            matrix = dataset.get("matrix", [])
            questions.append({
                "id": f"q_num_{uuid.uuid4().hex[:6]}",
                "category": "numerical_extraction",
                "question": f"How many true instances of '{classes[0]}' were correctly predicted by the system?",
                "target_metric": "confusion_matrix_diagonal",
                "expected_answer_type": "int",
                "ground_truth_target": {"class": classes[0], "value": matrix[0][0] if matrix else 0}
            })

        # Defect Auditing Question (if perturbation applied or correct)
        defect = perturbation_info.get("defect_type") if perturbation_info else "none"
        if defect and defect != "none":
            questions.append({
                "id": f"q_defect_{uuid.uuid4().hex[:6]}",
                "category": "defect_auditing",
                "question": "Carefully audit this scientific figure for visual presentation defects. Does it exhibit truncated axes, low contrast, readability blur, or missing labels?",
                "target_metric": "visual_integrity_audit",
                "expected_answer_type": "string",
                "ground_truth_target": {
                    "has_defect": True,
                    "defect_type": defect,
                    "description": perturbation_info.get("description", "")
                }
            })
        else:
            questions.append({
                "id": f"q_defect_{uuid.uuid4().hex[:6]}",
                "category": "defect_auditing",
                "question": "Audit this scientific figure for visual presentation defects. Are the axes, contrast, and labels compliant with standard academic publication criteria?",
                "target_metric": "visual_integrity_audit",
                "expected_answer_type": "string",
                "ground_truth_target": {
                    "has_defect": False,
                    "defect_type": "none",
                    "description": "Standard publication-grade compliant figure with non-truncated axes and clear typography."
                }
            })

        return questions
