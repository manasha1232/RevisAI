import re
from typing import Dict, Any, List
import numpy as np
import sklearn.metrics as sk_metrics
from .adapters import BaseVLMAdapter

class MultimodalModelEvaluator:
    """
    Evaluates multimodal model responses against independently computed ground-truth JSON
    using scikit-learn metrics alongside domain-specific visual reasoning metrics.
    """

    @staticmethod
    def extract_first_number(text: str) -> float:
        """Robustly extracts first float or integer number from text response."""
        match = re.search(r"[-+]?\d*\.?\d+", text.replace("%", "").replace(",", ""))
        if match:
            try:
                return float(match.group())
            except ValueError:
                return None
        return None

    @classmethod
    def evaluate_task(cls, task_bundle: Dict[str, Any], adapter: BaseVLMAdapter) -> Dict[str, Any]:
        """Runs evaluation for a full task bundle using the provided VLM adapter and scikit-learn."""
        img_path = task_bundle["figure_image_path"]
        questions = task_bundle["evaluation_questions"]
        ground_truths = {gt["question_id"]: gt for gt in task_bundle["ground_truth"]}
        
        results = []
        y_true_num = []
        y_pred_num = []
        y_true_defect = []
        y_pred_defect = []
        trend_correct = 0
        trend_total = 0

        for q in questions:
            qid = q["id"]
            gt = ground_truths.get(qid, {})
            cat = q["category"]
            
            raw_response = adapter.query_figure(img_path, q["question"])
            
            is_correct = False
            error_val = None
            failure_mode = None

            if cat == "numerical_extraction":
                predicted_num = cls.extract_first_number(raw_response)
                ref_val = float(gt.get("reference_answer", 0.0))
                acceptable = gt.get("acceptable_range", [ref_val, ref_val])
                
                if predicted_num is not None:
                    error_val = abs(predicted_num - ref_val)
                    y_true_num.append(ref_val)
                    y_pred_num.append(predicted_num)
                    if acceptable[0] <= predicted_num <= acceptable[1]:
                        is_correct = True
                    else:
                        failure_mode = "Coordinate/Scale Estimation Error"
                else:
                    y_true_num.append(ref_val)
                    y_pred_num.append(0.0)
                    failure_mode = "Missing Numerical Value in Response"

            elif cat in ["trend_reasoning", "legend_interpretation"]:
                trend_total += 1
                ref_ans = str(gt.get("reference_answer", "")).lower()
                resp_lower = raw_response.lower()
                
                if ref_ans in resp_lower or (gt.get("acceptable_synonyms") and any(s in resp_lower for s in gt["acceptable_synonyms"])):
                    is_correct = True
                    trend_correct += 1
                else:
                    failure_mode = "Trend Inversion / Legend Misattribution"

            elif cat == "defect_auditing":
                gt_defect = gt.get("reference_answer", {})
                has_defect = 1 if gt_defect.get("has_defect", False) else 0
                resp_lower = raw_response.lower()
                
                detected = 1 if any(w in resp_lower for w in ["defect", "truncated", "blur", "low contrast", "issue", "misleading", "poor", "unclear"]) else 0
                y_true_defect.append(has_defect)
                y_pred_defect.append(detected)
                
                if has_defect == detected:
                    is_correct = True
                else:
                    failure_mode = "Defect Oversight (Failed to detect presentation flaw)" if has_defect == 1 else "False Alarm"

            results.append({
                "question_id": qid,
                "category": cat,
                "question": q["question"],
                "model_response": raw_response,
                "reference_answer": gt.get("reference_answer"),
                "is_correct": is_correct,
                "numerical_error": round(error_val, 3) if error_val is not None else None,
                "failure_mode": failure_mode
            })

        # Calculate metrics using scikit-learn
        mae = float(sk_metrics.mean_absolute_error(y_true_num, y_pred_num)) if y_true_num else 0.0
        defect_acc = float(sk_metrics.accuracy_score(y_true_defect, y_pred_defect)) if y_true_defect else 1.0
        defect_f1 = float(sk_metrics.f1_score(y_true_defect, y_pred_defect, zero_division=1.0)) if y_true_defect else 1.0

        total_q = len(questions)
        total_correct = sum(1 for r in results if r["is_correct"])
        overall_accuracy = round((total_correct / total_q) * 100, 2) if total_q > 0 else 0.0

        return {
            "task_id": task_bundle["task_id"],
            "model_tested": getattr(adapter, "model_name", getattr(adapter, "model", "Unknown-VLM")),
            "total_questions": total_q,
            "overall_accuracy_pct": overall_accuracy,
            "mean_absolute_error": round(mae, 3),
            "trend_reasoning_accuracy_pct": round((trend_correct / trend_total) * 100, 2) if trend_total > 0 else 100.0,
            "defect_auditing_accuracy_pct": round(defect_acc * 100, 2),
            "defect_f1_score": round(defect_f1, 3),
            "evaluation_engine": "scikit-learn and custom verification metrics",
            "detailed_question_results": results
        }
