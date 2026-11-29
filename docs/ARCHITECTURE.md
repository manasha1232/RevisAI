# REVISAI System Architecture & Technical Specifications

**Innodata AI Hackathon – Track 2: Visual Task Factory**  
**Team:** Four Edge  
**Lead:** Manasha Pavithra J  

---

## 1. Architectural Philosophy

Frontier Vision-Language Models (VLMs) frequently falter when reasoning over complex scientific figures, suffering from coordinate blindness, axis truncation confusion, and legend misattribution. A common flaw in existing evaluation setups is using another LLM as a judge to assess figures, which introduces circular hallucinations and untrustworthy self-grading.

REVISAI solves this by building an automated, closed-loop **Visual Task Factory** where:
1. Scientific figures are parametrically generated from verifiable underlying mathematical functions.
2. Controlled visual defects (e.g. truncated axes, altered legends, blur) are deterministically injected.
3. Ground-truth answers are derived directly from the original data tensors, eliminating LLM bias.
4. Multimodal models are rigorously audited on numerical accuracy, trend reasoning, and defect identification using `scikit-learn` and custom verification metrics.

---

## 2. Technology Stack Mapping

| Layer | Technologies Used | Primary Responsibility |
| :--- | :--- | :--- |
| **Frontend** | React.js, TypeScript, Vite, Tailwind CSS | Interactive research dashboard, Figure Factory canvas, and academic inspection viewer |
| **Backend** | Python, FastAPI, REST APIs | Asynchronous task orchestration, RESTful service endpoints |
| **Synthetic Figure Generation** | NumPy, Pandas, Matplotlib | Parametric dataset generation and publication-grade 220 DPI rendering |
| **Image Perturbation** | OpenCV, Pillow | Controlled defect injection (truncated y-scale, missing labels, blur, low contrast) |
| **Visual Analysis** | OpenCV, scikit-image | Laplacian focus metrics, Michelson & RMS contrast, Hough transform axis alignment |
| **Text Extraction** | PaddleOCR | Independent OCR extraction of text annotations, units, and coordinate scales |
| **Multimodal Reasoning** | Vision-Language Models | Integration with Gemini, GPT-4o, and local evaluation harnesses |
| **Ground-Truth Engine** | Structured JSON, Python tensor validation | Mathematical lookup directly from source NumPy/Pandas matrices |
| **Model Evaluation** | scikit-learn & custom metrics | MAE, Defect F1 Score, accuracy scoring, and failure taxonomy classification |
| **Privacy & Storage** | Redis TTL, Docker isolation, AES-256-GCM, PostgreSQL | Zero-retention cloud sandboxing for unpublished research manuscripts |
| **Deployment** | Docker, GitHub | Multi-container Docker orchestration and continuous GitHub deployment |

---

## 3. Five-Stage Pipeline Flow

```
+--------------------+        +-------------------------+        +--------------------------+
| 1. Synthetic Data  |  --->  | 2. Figure Generation    |  --->  | 3. Controlled Variation  |
| (NumPy, Pandas)    |        | (Matplotlib @ 220 DPI)  |        | (OpenCV, Pillow)         |
+--------------------+        +-------------------------+        +--------------------------+
                                                                               |
                                                                               v
+--------------------+        +-------------------------+        +--------------------------+
| 6. Model Evaluation|  <---  | 5. Multimodal Reasoning |  <---  | 4. Task & Ground Truth   |
| (scikit-learn, MAE)|        | (Vision-Language Models)|        | (Deterministic JSON)     |
+--------------------+        +-------------------------+        +--------------------------+
```
