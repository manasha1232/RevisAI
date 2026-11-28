import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .api import auth, manuscripts, benchmark, reviewers, reports, private_sessions
from .services.benchmark_generator import SyntheticFigureFactory

app = FastAPI(
    title="REVISAI API — Research Evaluation & Verification through Intelligent AI",
    description="Multimodal Scientific Research Intelligence, Academic Peer Review Simulator & Synthetic Visual Benchmark Factory (Track 02)",
    version=settings.VERSION
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static file serving for synthetic graphs, uploaded papers, generated reports, and ephemeral private sessions
app.mount("/static", StaticFiles(directory=settings.STATIC_DIR), name="static")

# Include Routers
app.include_router(auth.router, prefix=settings.API_PREFIX)
app.include_router(manuscripts.router, prefix=settings.API_PREFIX)
app.include_router(benchmark.router, prefix=settings.API_PREFIX)
app.include_router(reviewers.router, prefix=settings.API_PREFIX)
app.include_router(reports.router, prefix=settings.API_PREFIX)
app.include_router(private_sessions.router, prefix=settings.API_PREFIX)

@app.on_event("startup")
def pregenerate_sample_figures():
    """Generates baseline demonstration figures on disk for immediate viewing."""
    try:
        # Figure 1: Convergence
        ds1 = SyntheticFigureFactory.generate_accuracy_dataset(seed=42)
        SyntheticFigureFactory.render_figure(ds1, defect_type="correct", task_id="sample_figure_1")
        
        # Figure 2: Loss Trajectory
        ds2 = SyntheticFigureFactory.generate_loss_dataset(seed=101)
        SyntheticFigureFactory.render_figure(ds2, defect_type="correct", task_id="sample_figure_2")
        
        # Figure 3: Ablation
        ds3 = SyntheticFigureFactory.generate_ablation_dataset(seed=7)
        SyntheticFigureFactory.render_figure(ds3, defect_type="correct", task_id="sample_figure_3")
        
        print("[REVISAI] Standard academic demonstration figures pre-generated successfully.")
    except Exception as e:
        print(f"[REVISAI Startup Warning] Could not pre-generate figures: {e}")

@app.get("/")
@app.get("/api/health")
def root():
    return {
        "product": "REVISAI",
        "full_name": "Research Evaluation and Verification through Intelligent AI",
        "status": "online",
        "api_docs": "/docs",
        "version": settings.VERSION
    }
