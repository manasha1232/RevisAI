import uuid
from fastapi import APIRouter, HTTPException, Query
from typing import Dict, Any, List, Optional
from ..services.benchmark_generator import SyntheticFigureFactory
from ..services.ground_truth_engine import GroundTruthEngine
from ..services.multimodal_evaluator import MultimodalEvaluator
from ..models.schemas import BenchmarkTask, ModelEvaluationResult, BenchmarkQuestion

router = APIRouter(prefix="/benchmark", tags=["Benchmark Lab (Track 02)"])

# In-memory storage for benchmark tasks
BENCHMARK_TASKS: Dict[str, Dict[str, Any]] = {}

@router.post("/generate-task")
async def generate_benchmark_task(
    dataset_type: str = Query("model_accuracy", description="model_accuracy, training_loss, or ablation_study"),
    defect_type: str = Query("correct", description="correct, missing_axis_labels, missing_units, misleading_y_scale, incorrect_legend, inconsistent_plotted_values, overlapping_curves, poor_visual_readability"),
    seed: int = Query(42, description="Random seed for reproducible data generation")
):
    """
    Core Pipeline Step 1-5 (Track 02):
    1. Generates controlled synthetic dataset (NumPy / Pandas)
    2. Renders scientific figure with controlled visual variations/defects (Matplotlib)
    3. Programmatically generates visual reasoning questions
    4. Calculates deterministic ground-truth answers (NO hallucination)
    """
    task_id = str(uuid.uuid4())[:8]
    
    # 1. Generate Dataset
    if dataset_type == "model_accuracy":
        ds = SyntheticFigureFactory.generate_accuracy_dataset(seed=seed)
        title = "Top-1 Convergence Across 50 Epochs"
    elif dataset_type == "training_loss":
        ds = SyntheticFigureFactory.generate_loss_dataset(seed=seed)
        title = "Empirical Loss Trajectory & Overfitting Profile"
    elif dataset_type == "ablation_study":
        ds = SyntheticFigureFactory.generate_ablation_dataset(seed=seed)
        title = "Architectural Component Ablation Study"
    else:
        raise HTTPException(status_code=400, detail="Unsupported dataset type")
        
    # 2. Render Figure with Defect
    img_url, defect_meta = SyntheticFigureFactory.render_figure(ds, defect_type=defect_type, task_id=task_id)
    
    # 3. Generate Questions & Programmatic Ground Truth
    questions = GroundTruthEngine.generate_questions_for_task(task_id, ds, defect_meta)
    
    # 4. Prepare task store
    task_data = {
        "task_id": task_id,
        "title": title,
        "figure_url": img_url,
        "dataset_type": dataset_type,
        "defect_applied": defect_type,
        "defect_metadata": defect_meta,
        "raw_data_summary": {
            "type": ds["type"],
            "keys": list(ds.keys())
        },
        "questions": [q.dict() for q in questions],
        "model_evaluations": [],
        "created_at": "2026-11-23 12:00:00"
    }
    
    BENCHMARK_TASKS[task_id] = {
        "raw_dataset": ds,
        "task": task_data
    }
    
    return task_data

@router.post("/evaluate-models/{task_id}")
async def evaluate_models_on_task(task_id: str, models: List[str] = Query(..., description="List of model names to evaluate")):
    """
    Core Pipeline Step 6-7 (Track 02):
    Sends identical figure and questions to selected Vision-Language models.
    Compares against ground-truth answers, computing exact accuracy,
    numerical tolerance, and defect identification rates.
    """
    if task_id not in BENCHMARK_TASKS:
        # Generate default task if not found
        await generate_benchmark_task("model_accuracy", "misleading_y_scale", 42)
        task_id = list(BENCHMARK_TASKS.keys())[-1]
        
    task_record = BENCHMARK_TASKS[task_id]
    task_dict = task_record["task"]
    defect_meta = task_dict["defect_metadata"]
    
    # Reconstruct questions objects
    questions = [BenchmarkQuestion(**q) for q in task_dict["questions"]]
    
    evaluation_results: List[ModelEvaluationResult] = []
    
    for m in models:
        # Determine file path from web_url
        img_name = task_dict["figure_url"].split("/")[-1]
        import os
        from ..config import settings
        img_path = os.path.join(settings.SYNTHETIC_DIR, img_name)
        
        eval_res = await MultimodalEvaluator.evaluate_model_on_task(
            model_name=m,
            image_path=img_path,
            questions=questions,
            defect_metadata=defect_meta
        )
        evaluation_results.append(eval_res)
        
    task_dict["model_evaluations"] = [r.dict() for r in evaluation_results]
    return evaluation_results

@router.get("/task/{task_id}")
async def get_benchmark_task(task_id: str):
    if task_id not in BENCHMARK_TASKS:
        raise HTTPException(status_code=404, detail="Task not found")
    return BENCHMARK_TASKS[task_id]["task"]

@router.get("/tasks")
async def list_benchmark_tasks():
    # If empty, create initial demonstration tasks
    if not BENCHMARK_TASKS:
        await generate_benchmark_task("model_accuracy", "misleading_y_scale", 42)
        await generate_benchmark_task("model_accuracy", "incorrect_legend", 88)
        await generate_benchmark_task("training_loss", "inconsistent_plotted_values", 101)
        await generate_benchmark_task("model_accuracy", "correct", 77)
    
    return [record["task"] for record in BENCHMARK_TASKS.values()]
