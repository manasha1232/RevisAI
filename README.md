# REVISAI — Research Evaluation and Verification through Intelligent AI
> **Research. Review. Refine.**  
> *Multimodal Scientific Research Intelligence & Peer Review Platform*

---

## 🏛️ Project Identity & Core Concept

**REVISAI** is an evidence-linked scientific research evaluation platform designed for academic authors, research scholars, professors, and editorial boards. Rather than operating as a superficial PDF summarizer or conversational chatbot, REVISAI evaluates whether research methodology, experimental evidence, numerical results, scientific figures, and conclusions are mathematically consistent.

### Two Complementary Evaluation Paradigms:
1. **Standard Research Evaluation**: A persistent academic workspace for researchers managing long-term paper versions, tracking historical evaluations, and storing downloadable audits.
2. **REVISAI Private Session**: A temporary, isolated cloud-based evaluation environment accessed via single-use unguessable links (`/private/session/{secure-token}`), offering ephemeral processing with zero permanent manuscript storage and automatic file shredding upon expiration.

### 🔬 Primary Hackathon Focus — Track 02: Visual Task Factory
REVISAI is engineered primarily as a **Synthetic Scientific Visual Task Generation and Multimodal Benchmarking Platform**:
- **Synthetic Data Generation**: Programmatically synthesizes scientific datasets using NumPy and Pandas (Convergence across 50 epochs, empirical loss divergence, multi-component ablation suites).
- **Controlled Visual Variation Engine**: Uses Matplotlib to render high-resolution 220 DPI plots with 8 controlled defect categories:
  1. Pristine baseline (publication quality)
  2. Misleading truncated Y-axis scale (e.g. interval [91%, 96%] exaggerating small differences)
  3. Inverted/swapped legend labels
  4. Missing axis labels
  5. Missing scientific physical/percentage units
  6. Numerical plotted divergence (contradicting underlying table)
  7. Overlapping monochromatic curves
  8. Poor visual readability (4pt fonts, high-density gridlines)
- **Deterministic Ground-Truth Answer Engine**: Calculates exact numerical reference answers programmatically from dataset arrays—**100% free from LLM hallucination**.
- **Multimodal AI Benchmarking Harness**: Evaluates Vision-Language Models (RevisAI Scientific Vision Baseline, Gemini 1.5 Flash/Pro, GPT-4o Vision), measuring answer accuracy, numerical error tolerances, visual defect identification rates, and failure mode taxonomies.

---

## 🎨 Academic Editorial Design System

- **Background:** `#F8F7F3` (Warm ivory paper tone)
- **Card Background:** `#FFFFFF` (Crisp white)
- **Primary Text:** `#172B3A` (Deep academic navy)
- **Secondary Text:** `#71808B` (Muted slate)
- **Primary Accent:** `#397D78` (Scholarly sage teal)
- **Border:** `#E6E7E3` (Thin, subtle academic border)
- **Warning Indicator:** `#C28A37` (Muted amber)
- **Critical Flag:** `#B75D59` (Restrained crimson)
- **Subtle Surface:** `#F1F2ED`
- **Typography:**
  - *DM Sans*: UI, body text, buttons, and navigation.
  - *DM Serif Display*: Large editorial headings and statement typography.
  - *IBM Plex Mono*: Technical metrics, p-values, scores, and identifiers.

---

## 🚀 Quickstart Guide

### 1. Start the FastAPI Backend
```powershell
cd C:\Users\manas\.gemini\antigravity\scratch\revisai\backend
python run.py
```
*Backend runs on `http://localhost:8000` with interactive API docs at `http://localhost:8000/docs`.*

### 2. Start the Vite React Frontend
```powershell
cd C:\Users\manas\.gemini\antigravity\scratch\revisai\frontend
npm run dev
```
*Frontend runs on `http://localhost:5173`.*

---

## 📁 System Architecture

```
revisai/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth.py              # Academic credentials & roles
│   │   │   ├── manuscripts.py       # Paper ingestion & evaluation
│   │   │   ├── benchmark.py         # Track 02 Synthetic Factory & VLM benchmarking
│   │   │   ├── reviewers.py         # 3 Reviewer personas & author rebuttal simulator
│   │   │   ├── reports.py           # Downloadable PDF & DOCX export
│   │   │   └── private_sessions.py  # Ephemeral session creation & cleanup endpoints
│   │   ├── services/
│   │   │   ├── benchmark_generator.py # NumPy data & Matplotlib 8 defect renderer
│   │   │   ├── ground_truth_engine.py # Deterministic reference calculation
│   │   │   ├── multimodal_evaluator.py# Multi-model evaluation harness
│   │   │   ├── pdf_processor.py       # PyMuPDF document extraction
│   │   │   ├── context_extractor.py   # Problem-to-claim relationship graph
│   │   │   ├── figure_extractor.py    # Zero-baseline & axis unit auditing
│   │   │   ├── result_verifier.py     # Percentage point calculator (+2.4 pp)
│   │   │   ├── reviewer_engine.py     # Methodology, Experimental & Contribution personas
│   │   │   ├── readiness_engine.py    # 6-category publication readiness index
│   │   │   ├── report_generator.py    # ReportLab & python-docx compilation
│   │   │   ├── session_manager.py     # Ephemeral session lifecycle & token validation
│   │   │   └── cleanup_service.py     # Byte overwriting & unrecoverable shredding
│   │   ├── models/schemas.py        # Typed Pydantic schemas
│   │   └── main.py                  # FastAPI application entrypoint
│   ├── test_system.py               # End-to-end backend verification script
│   └── test_private_sessions.py     # Full private session lifecycle verification
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── layout/ (Navbar, Footer, Sidebar, WorkspaceLayout)
    │   │   ├── pdf-viewer/ (InteractiveDocViewer with page jump links)
    │   │   └── ui/ (AcademicBadge, MetricCards)
    │   ├── pages/
    │   │   ├── LandingPage.tsx         # Editorial landing page with dual evaluation options
    │   │   ├── HowItWorksPage.tsx      # 6-stage audit protocol breakdown
    │   │   ├── FeaturesPage.tsx        # 6 core capabilities detailed
    │   │   ├── BenchmarkPage.tsx       # Track 02 public showcase & defect taxonomy
    │   │   ├── AboutPage.tsx           # Mission & scientific philosophy
    │   │   ├── LoginPage.tsx & SignupPage.tsx # Academic onboarding & role selection
    │   │   ├── DashboardPage.tsx       # Research overview & activity stream
    │   │   ├── ManuscriptsPage.tsx     # Full manuscript repository with filters
    │   │   ├── UploadPage.tsx          # Multi-stage PDF ingestion workstation
    │   │   ├── EvaluationPage.tsx      # 3-column PDF viewer & findings panel
    │   │   ├── ContextIntelligencePage.tsx # Problem-to-claim relational diagram
    │   │   ├── FigureAnalysisPage.tsx  # 3-column scientific figure inspection
    │   │   ├── ResultsPage.tsx         # Baseline percentage points vs relative gains
    │   │   ├── ReviewerPanelPage.tsx   # 3 Reviewer personas & interactive rebuttal test
    │   │   ├── ReadinessPage.tsx       # Publication readiness index & venue fit
    │   │   ├── BenchmarkLabPage.tsx    # Interactive Track 02 Synthetic Figure Factory!
    │   │   ├── ReportsPage.tsx         # Downloadable PDF & DOCX reports
    │   │   ├── SettingsPage.tsx        # Academic credentials & VLM API keys
    │   │   ├── PrivateSessionConfigPage.tsx # Ephemeral session configuration & link creation
    │   │   └── PrivateSessionWorkspacePage.tsx # Dedicated isolated private workspace
    │   └── services/api.ts          # Strongly typed client API with graceful fallbacks
    └── tailwind.config.js           # Exact academic color tokens & fonts
```

---

## 🔒 Private Session Security Guarantees
- **Unguessable URL Tokens**: 256-bit entropy cryptographic tokens (`secrets.token_urlsafe(32)`).
- **Zero Persistent Storage**: Files are written exclusively to ephemeral session folders (`static/private_sessions/{id}/`).
- **Cryptographic File Purging**: Upon session expiration or manual destruction, files are overwritten with zeroes and recursively purged from disk (`shutil.rmtree`).
- **Post-Deletion Audit Receipts**: Returns verified destruction receipts detailing purged file counts, wiped bytes, and permanent token revocation.
