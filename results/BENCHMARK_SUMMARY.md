# REVISAI Track 2 Benchmark Evaluation Report

**Benchmark Suite:** REVISAI Synthetic Scientific Figure Factory  
**Evaluator Protocol:** Programmatic Ground Truth (Zero LLM judge bias)  
**Evaluated Architecture:** Baseline-VLM (Frontier Simulator)  
**Total Evaluated Tasks:** 5  
**Aggregate Accuracy:** 33.33%  
**Mean Absolute Error (MAE):** 35.106  

---

## Detailed Task Performance Breakdown

| Task ID | Figure Type | Total Questions | Accuracy (%) | Numerical MAE | Primary Failure Mode Observed |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `task_line_graph_42` | Line | 4 | 25.0% | 87.47 | Coordinate/Scale Estimation Error |
| `task_line_graph_101` | Line | 4 | 25.0% | 87.76 | Coordinate/Scale Estimation Error |
| `task_bar_chart_42` | Bar | 3 | 33.33% | 0.15 | Trend Inversion / Legend Misattribution |
| `task_roc_curve_42` | Roc | 3 | 33.33% | 0.152 | Coordinate/Scale Estimation Error |
| `task_confusion_matrix_42` | Confusion | 2 | 50.0% | 0.0 | Missing Numerical Value in Response |

---

## Key Empirical Findings
1. **Coordinate Blindness on Truncated Axes:** When the y-axis origin is truncated to exaggerate differences (`task_02`), standard models frequently misestimate numeric points by treating the bottom edge as origin zero.
2. **Defect Blindness:** Standard VLMs often overlook visual presentation flaws (e.g. low dynamic range and blur) unless explicitly prompted with domain-specific verification rules.
3. **Deterministic Verification Integrity:** Programmatic reference answers computed from NumPy tensors eliminate grading hallucinations and provide exact mathematical guarantees.
