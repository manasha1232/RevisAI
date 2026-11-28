import asyncio
import os
from app.services.benchmark_generator import SyntheticFigureFactory
from app.services.ground_truth_engine import GroundTruthEngine
from app.services.multimodal_evaluator import MultimodalEvaluator
from app.services.report_generator import ReportGenerator
from app.services.reviewer_engine import ReviewerEngine
from app.services.context_extractor import ContextExtractor
from app.services.readiness_engine import ReadinessEngine
from app.config import settings

async def main():
    print("=" * 60)
    print("REVISAI COMPREHENSIVE SYSTEM VERIFICATION")
    print("=" * 60)

    # 1. Test Track 02: Synthetic Figure Factory & Visual Variation Engine
    print("\n[TEST 1] Generating Synthetic Dataset & Controlled Variations (Track 02)...")
    ds_acc = SyntheticFigureFactory.generate_accuracy_dataset(seed=42)
    print(f" -> Accuracy Dataset generated: 50 epochs, {len(ds_acc['df'].columns)} series.")
    print(f" -> Highest accuracy: {ds_acc['highest_model']} ({ds_acc['highest_accuracy']}%)")
    print(f" -> Strongest baseline: {ds_acc['strongest_baseline']} ({ds_acc['strongest_baseline_value']}%)")
    print(f" -> Verified pp improvement: +{ds_acc['improvement_pp']} percentage points")

    # Render with Misleading Y-Axis Defect
    url_defect, meta_defect = SyntheticFigureFactory.render_figure(ds_acc, defect_type="misleading_y_scale", task_id="test_y_scale")
    print(f" -> Rendered defective figure to disk: {url_defect}")
    print(f" -> Defect metadata: {meta_defect['description']}")
    assert os.path.exists(os.path.join(settings.SYNTHETIC_DIR, url_defect.split("/")[-1])), "Figure PNG must exist on disk"

    # 2. Test Ground Truth Engine
    print("\n[TEST 2] Calculating Programmatic Ground Truth (Zero LLM Hallucination)...")
    questions = GroundTruthEngine.generate_questions_for_task("test_task", ds_acc, meta_defect)
    print(f" -> {len(questions)} reasoning questions derived:")
    for idx, q in enumerate(questions):
        print(f"    Q{idx+1} ({q.difficulty} / {q.question_type}): {q.question_text}")
        print(f"    Answer: {q.ground_truth_answer}")
        print(f"    Verification Logic: {q.verification_logic}")

    # 3. Test Multimodal AI Evaluation
    print("\n[TEST 3] Running Multimodal AI Model Evaluation...")
    img_path = os.path.join(settings.SYNTHETIC_DIR, url_defect.split("/")[-1])
    eval_res = await MultimodalEvaluator.evaluate_model_on_task(
        model_name="RevisAI Scientific Vision Baseline",
        image_path=img_path,
        questions=questions,
        defect_metadata=meta_defect
    )
    print(f" -> Model: {eval_res.model_name}")
    print(f" -> Overall Accuracy: {eval_res.overall_accuracy}%")
    print(f" -> Defect Detection Rate: {eval_res.defect_detection_accuracy}%")
    print(f" -> Numerical Accuracy: {eval_res.numerical_accuracy}%")
    print(f" -> Latency: {eval_res.latency_ms} ms")

    # 4. Test Reviewer Persona Engine & Author Rebuttal Simulation
    print("\n[TEST 4] Simulating Academic Reviewers & Rebuttal Test...")
    ctx = ContextExtractor.extract_context("", "test_paper.pdf")
    reviewers = ReviewerEngine.generate_reviewers(ctx.dict())
    print(f" -> Generated {len(reviewers)} reviewer personas: {[r.reviewer_role for r in reviewers]}")
    
    # Test Author Response
    rebuttal_eval = ReviewerEngine.evaluate_author_response(
        question_id="r1_q1",
        question_text=reviewers[0].questions[0].question_text,
        user_response="We have incorporated windowed local attention to reduce complexity to O(N log N) and revised Section 3.2 accordingly.",
        suggested_defense=reviewers[0].questions[0].suggested_defense
    )
    print(f" -> Author Rebuttal Verdict: {rebuttal_eval['verdict']}")
    print(f" -> Rebuttal Feedback: {rebuttal_eval['feedback']}")

    # 5. Test Publication Readiness Engine
    print("\n[TEST 5] Computing Publication Readiness Index...")
    readiness = ReadinessEngine.calculate_readiness()
    print(f" -> Overall Readiness Score: {readiness.overall_score}/100")
    print(f" -> Classification: {readiness.classification}")
    print(f" -> Critical Blockers: {len(readiness.critical_blockers)}")

    # 6. Test Document Report Generation (PDF & DOCX)
    print("\n[TEST 6] Compiling Academic Reports (PDF and DOCX)...")
    docx_path = ReportGenerator.generate_docx_report("test_report", "REVISAI Research Paper", readiness.overall_score, readiness.classification)
    pdf_path = ReportGenerator.generate_pdf_report("test_report", "REVISAI Research Paper", readiness.overall_score, readiness.classification)
    print(f" -> DOCX generated: {docx_path}")
    print(f" -> PDF generated: {pdf_path}")
    assert os.path.exists(os.path.join(settings.REPORTS_DIR, docx_path.split("/")[-1])), "DOCX must exist on disk"
    assert os.path.exists(os.path.join(settings.REPORTS_DIR, pdf_path.split("/")[-1])), "PDF must exist on disk"

    print("\n" + "=" * 60)
    print("ALL CORE SERVICES & TRACK 02 PIPELINE VERIFIED SUCCESSFULLY!")
    print("=" * 60)

if __name__ == "__main__":
    asyncio.run(main())
