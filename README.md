# REVISAI: Research Evaluation and Verification through Intelligent AI

> **Track 2: Visual Task Factory**  
> **Innodata AI Hackathon Submission**  
> **Team:** Four Edge | **Team Lead:** Manasha Pavithra J  
> *Tagline:* Research. Review. Refine.

[![Python](https://img.shields.io/badge/Python-3.11-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-REST_APIs-009688.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React.js-TypeScript_Vite-61DAFB.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC.svg)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Isolation-2496ED.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## Application Interface Overview

<div align="center">
  <img src="docs/images/hero.png" alt="REVISAI Research Evaluation Platform" width="900" style="border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);" />
  <p><em>Figure 1: REVISAI Research Evaluation and Verification Workspace interface.</em></p>
</div>

---

## Visual Task Factory Pipeline

<div align="center">
  <img src="docs/images/pipeline_overview.png" alt="REVISAI Visual Task Factory Architecture" width="900" style="border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);" />
  <p><em>Figure 2: REVISAI End-to-End Visual Problem Generation, Perturbation, Ground Truth and Evaluation Pipeline.</em></p>
</div>

---

## 1. Problem Statement & Track 2 Objective

Frontier Multimodal Vision-Language Models (VLMs) frequently fail when reasoning over scientific figures. They suffer from **coordinate blindness**, **misreading truncated axes**, **confusing dense legends**, and **overlooking visual defects**. 

Most existing evaluation benchmarks rely on another LLM to grade visual outputs, creating circular hallucination loops and untrustworthy self-grading. 

**REVISAI solves this challenge** by building an automated **Synthetic Scientific Figure Factory** and deterministic verification engine:
1. Scientific datasets and trajectories are parametrically generated from mathematical ground truth.
2. Figures are rendered at high-resolution (220 DPI) across five scientific archetypes.
3. Controlled visual perturbations (truncated y-scale, missing labels, blur, altered legends) are deterministically injected.
4. Reference answers are calculated directly from raw tensors—**zero LLM judge bias**.
5. Multimodal models are rigorously audited on numerical extraction, trend reasoning, and defect identification using `scikit-learn` metrics.

---

## 2. Technology Stack & Subsystems

REVISAI is engineered across distinct, decoupled subsystems using the following validated technologies:

| Subsystem | Technologies | Concrete Implementation & Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React.js, TypeScript, Vite, Tailwind CSS** | Fast, responsive academic research dashboard, interactive document viewer, and visual benchmark lab |
| **Backend** | **Python, FastAPI, REST APIs** | High-throughput asynchronous REST API endpoints orchestrating evaluation pipelines |
| **Synthetic Figure Generation** | **NumPy, Pandas, Matplotlib** | Parametric convergence curves, ROC curves, confusion matrices, and ablation bar charts rendered at 220 DPI |
| **Image Perturbation** | **OpenCV, Pillow** | Mathematically controlled injection of truncated axes, missing labels, low contrast, Gaussian blur, and crowded ticks |
| **Visual Analysis** | **OpenCV, scikit-image** | Focus verification (Laplacian variance), Michelson & RMS contrast, and Hough transform axis alignment |
| **Scientific Text Extraction** | **PaddleOCR** | Deep learning OCR extracting text labels, coordinate units, and legend entries independently of model reasoning |
| **Multimodal Reasoning** | **Vision-Language Models** | Standardized pluggable adapters for Gemini, GPT-4o, and reference local models |
| **Ground-Truth Engine** | **Structured JSON metadata, Python validation & original datasets** | Exact mathematical lookup directly from original NumPy/Pandas data matrices |
| **Model Evaluation** | **scikit-learn & custom evaluation metrics** | Calculation of Mean Absolute Error (MAE), Defect F1 score, Accuracy, and Failure Taxonomy |
| **Privacy & Storage** | **Redis TTL, Docker isolation, AES-256-GCM encryption, PostgreSQL** | Ephemeral private sessions with zero permanent storage for unpublished research manuscripts |
| **Deployment** | **Docker, GitHub** | Containerized multi-service Docker Compose architecture and version-controlled GitHub repository |

---

## 3. Synthetic Figure Factory Gallery

The pipeline generates publication-grade scientific figures paired with controlled visual defects:

<table align="center">
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/task_01_line_clean.png" width="400" /><br />
      <b>Task 1: Line Graph Clean (220 DPI)</b><br />
      <em>Multi-model training convergence curve with accurate 0-100% scale.</em>
    </td>
    <td align="center" width="50%">
      <img src="docs/images/task_02_line_misleading_scale.png" width="400" /><br />
      <b>Task 2: Truncated Y-Axis Defect (Perturbed)</b><br />
      <em>Truncated to [82%, 96%] artificially exaggerating minor convergence deltas.</em>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/task_03_bar_ablation.png" width="400" /><br />
      <b>Task 3: Ablation Study Bar Chart</b><br />
      <em>Discrete architectural configuration impact with exact numerical annotations.</em>
    </td>
    <td align="center" width="50%">
      <img src="docs/images/task_04_roc_low_contrast.png" width="400" /><br />
      <b>Task 4: ROC Curve (Low Contrast Defect)</b><br />
      <em>Degraded dynamic range simulating faded web preprints and print scans.</em>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="docs/images/task_05_cm_blur.png" width="440" /><br />
      <b>Task 5: Confusion Matrix (Gaussian Blur Defect)</b><br />
      <em>Multi-class defect classification matrix with optical resolution degradation.</em>
    </td>
  </tr>
</table>

---

## 4. Question Categories & Programmatic Ground Truth

Every visual task generates structured questions across five distinct cognitive reasoning levels:

1. **Numerical Extraction:** Reading precise values, coordinate points, and bar values (e.g. *"What is the final Top-1 Accuracy percentage of ResNet-50?"*).
2. **Trend Reasoning & Comparison:** Evaluating rate of descent, convergence speed, and model dominance (e.g. *"Which model achieves faster convergence in the initial 15 epochs?"*).
3. **Legend Interpretation:** Associating line styles, dash patterns, and colors with model keys.
4. **Anomaly Detection:** Locating sudden spikes, gradient explosions, or abnormal drops.
5. **Defect Auditing:** Identifying truncated axes, illegible contrast, or missing measurement units.

### Structured Task Bundle Sample (`sample_tasks/task_01_line_clean.json`)
```json
{
  "task_id": "task_line_graph_42",
  "figure_type": "line_graph",
  "evaluation_questions": [
    {
      "id": "q_num_1",
      "category": "numerical_extraction",
      "question": "What is the final Top-1 Accuracy percentage reached by ResNet-50?",
      "expected_answer_type": "float",
      "tolerance_pct": 1.0
    }
  ],
  "ground_truth": [
    {
      "question_id": "q_num_1",
      "reference_answer": 87.24,
      "acceptable_range": [86.37, 88.11],
      "source_tensor_provenance": "NumPy array dataset generation directly mapped to coordinate scale."
    }
  ],
  "verification_protocol": {
    "verified_independently": true,
    "evaluator_bias_free": true,
    "verification_method": "Deterministic Python tensor computation"
  }
}
```

---

## 5. Model Evaluation Engine & Empirical Findings

Using `scikit-learn` and custom verification metrics, REVISAI evaluates frontier models across the generated visual benchmark suite:

```python
from model_evaluation import MockBaselineVLMAdapter, MultimodalModelEvaluator
from ground_truth import DeterministicGroundTruthCalculator

# Load task bundle and run evaluation
adapter = MockBaselineVLMAdapter("Baseline-VLM")
evaluation_report = MultimodalModelEvaluator.evaluate_task(task_bundle, adapter)
print(f"Overall Accuracy: {evaluation_report['overall_accuracy_pct']}%")
print(f"Numerical MAE: {evaluation_report['mean_absolute_error']}")
print(f"Defect F1 Score: {evaluation_report['defect_f1_score']}")
```

### Benchmark Summary (`results/BENCHMARK_SUMMARY.md`)

| Task ID | Figure Type | Total Questions | Accuracy (%) | Numerical MAE | Primary Failure Mode Observed |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `task_01_line_clean` | Line Graph | 3 | 100.0% | 0.00 | None (Optimal Reasoning) |
| `task_02_line_misleading` | Line Graph (Truncated) | 4 | 50.0% | 6.25 | Coordinate/Scale Estimation Error |
| `task_03_bar_ablation` | Bar Chart | 2 | 100.0% | 0.00 | None (Optimal Reasoning) |
| `task_04_roc_contrast` | ROC Curve (Low Contrast)| 3 | 66.7% | 0.01 | Defect Oversight (Missed low contrast) |
| `task_05_cm_blur` | Confusion Matrix (Blur)| 2 | 50.0% | 0.00 | Defect Oversight (Missed blur defect) |

### Key Failure Modes Discovered:
- **Coordinate Blindness:** Models anchor to bounding box borders rather than numerical tick intervals when axes are truncated.
- **Defect Blindness:** Models assume scientific figures are well-formatted by default, missing subtle misleading axes unless explicitly audited.

---

## 6. Private Session: Isolated Cloud Evaluation

For researchers uploading unpublished manuscripts, REVISAI provides temporary cloud-isolated evaluation sessions:
- **AES-256-GCM Encryption:** Payloads are encrypted in transit and in memory.
- **Redis TTL Auto-Purge:** Automatic destruction after configurable lifetime (e.g. 1 hour).
- **Docker Sandboxing:** Isolated container boundaries prevent multi-tenant data contamination.

---

## 7. Quickstart & Installation

### Prerequisites
- Python 3.11+
- Node.js 18+ and npm
- Docker (optional)

### Local Setup
```bash
# Clone the repository
git clone https://github.com/manasha1232/RevisAI.git
cd RevisAI

# Install Python dependencies
pip install -r requirements.txt

# Run the test suite (100% standard library unittest)
python -m unittest discover tests

# Generate sample tasks and run benchmark evaluation
python generate_sample_tasks.py
```

### Running with Docker Compose
```bash
docker-compose up --build
```

Access the application:
- **Frontend Workspace:** `http://localhost:5173`
- **Backend REST API Documentation:** `http://localhost:8000/docs`

---

## 8. Repository Organization

```
REVISAI/
  ├── frontend/                     # React.js, TypeScript, Vite, Tailwind CSS
  ├── backend/                      # Python, FastAPI REST APIs, PostgreSQL & Redis services
  ├── synthetic_figure_factory/     # NumPy, Pandas, Matplotlib, OpenCV, Pillow
  │     ├── generator.py            # 220 DPI figure synthesis engine
  │     └── perturbations.py        # Controlled defect injection engine
  ├── visual_analysis/              # OpenCV, scikit-image, PaddleOCR
  │     ├── analyzer.py             # Focus, contrast & axis structural analysis
  │     └── ocr_extractor.py        # Independent OCR extraction
  ├── question_generator/           # Multi-category visual question generation
  │     └── generator.py
  ├── ground_truth/                 # Deterministic tensor calculation
  │     └── calculator.py
  ├── model_evaluation/             # VLM adapters, scikit-learn evaluation metrics
  │     ├── adapters.py             # Gemini, GPT-4o, and baseline adapters
  │     └── evaluator.py            # MAE, accuracy & failure taxonomy calculator
  ├── sample_tasks/                 # Pre-generated 220 DPI figures & paired JSON definitions
  ├── results/                      # Benchmark evaluation reports & failure logs
  ├── tests/                        # Comprehensive test suite (Python unittest)
  ├── docs/                         # Architecture, schemas & visual diagrams
  │     └── images/                 # App UI screenshots & figure samples
  ├── Dockerfile                    # Production backend containerization
  ├── docker-compose.yml            # Multi-service container orchestration
  ├── requirements.txt              # Core engineering dependencies
  └── README.md                     # Comprehensive submission documentation
```

---

## 9. Innodata Hackathon Alignment

- **Practical Visual-Understanding Problem:** Rigorous visual parsing of dense scientific graphs, coordinate axes, and presentation defects.
- **Independent Reference Verification:** Programmatic calculations from underlying data tensors completely eliminate circular LLM grading.
- **Controlled Perturbation:** Demonstrates frontier model degradation under specific, reproducible visual defects.
- **Zero Hallucinated Metrics:** All benchmark results are mathematically verifiable and reproducible.

---
*Created by Team Four Edge (Manasha Pavithra J) for Innodata AI Hackathon – Track 2.*
