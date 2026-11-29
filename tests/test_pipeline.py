import os
import unittest
import numpy as np
import pandas as pd

from synthetic_figure_factory import SyntheticFigureGenerator, FigurePerturbationEngine
from visual_analysis import ScientificVisualAnalyzer, ScientificOCRExtractor
from question_generator import ScientificQuestionGenerator
from ground_truth import DeterministicGroundTruthCalculator
from model_evaluation import MockBaselineVLMAdapter, MultimodalModelEvaluator
from backend.app.services.privacy_engine import EphemeralPrivacyManager

class TestRevisAITrack2Pipeline(unittest.TestCase):
    """
    Test suite for REVISAI Track 2: Visual Task Factory and Multimodal Model Evaluation.
    Uses Python's standard unittest framework to verify end-to-end functionality.
    """

    @classmethod
    def setUpClass(cls):
        cls.test_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "test_artifacts")
        os.makedirs(cls.test_dir, exist_ok=True)
        cls.fig_path = os.path.join(cls.test_dir, "test_line.png")
        cls.perturbed_path = os.path.join(cls.test_dir, "test_perturbed.png")

    def test_01_synthetic_figure_generation(self):
        """Tests NumPy, Pandas, and Matplotlib figure generation."""
        dataset = SyntheticFigureGenerator.generate_line_dataset(seed=42, num_points=30)
        self.assertEqual(dataset["type"], "line_graph")
        self.assertIn("series_names", dataset)
        self.assertEqual(len(dataset["series_names"]), 4)
        
        # Test rendering 220 DPI image
        rendered_path = SyntheticFigureGenerator.render(dataset, self.fig_path)
        self.assertTrue(os.path.exists(rendered_path))
        self.assertGreater(os.path.getsize(rendered_path), 5000)

    def test_02_image_perturbation(self):
        """Tests OpenCV and Pillow image perturbation engine."""
        res = FigurePerturbationEngine.apply_low_contrast(self.fig_path, self.perturbed_path, factor=0.4)
        self.assertEqual(res["defect_type"], "low_contrast")
        self.assertTrue(os.path.exists(self.perturbed_path))
        self.assertGreater(os.path.getsize(self.perturbed_path), 5000)

    def test_03_visual_analysis(self):
        """Tests OpenCV and scikit-image structural analysis."""
        analysis = ScientificVisualAnalyzer.full_structural_inspection(self.fig_path)
        self.assertIn("blur_metric", analysis)
        self.assertIn("contrast", analysis)
        self.assertIn("shannon_entropy", analysis["contrast"])
        self.assertIn("axes_detection", analysis)
        self.assertTrue(analysis["is_sharp"])

    def test_04_scientific_text_extraction(self):
        """Tests PaddleOCR and morphological text region extraction."""
        extractor = ScientificOCRExtractor()
        ann = extractor.get_axis_and_legend_annotations(self.fig_path)
        self.assertIn("total_text_regions_detected", ann)
        self.assertGreater(ann["total_text_regions_detected"], 0)

    def test_05_ground_truth_and_questions(self):
        """Tests deterministic ground-truth engine and question generation."""
        dataset = SyntheticFigureGenerator.generate_line_dataset(seed=42)
        questions = ScientificQuestionGenerator.generate_questions_for_task(dataset, None)
        self.assertGreaterEqual(len(questions), 3)

        bundle = DeterministicGroundTruthCalculator.build_task_bundle(dataset, self.fig_path, questions, None)
        self.assertTrue(bundle["verification_protocol"]["verified_independently"])
        self.assertEqual(len(bundle["ground_truth"]), len(questions))

    def test_06_model_evaluation_with_sklearn(self):
        """Tests scikit-learn metrics integration in multimodal model evaluation."""
        dataset = SyntheticFigureGenerator.generate_line_dataset(seed=42)
        questions = ScientificQuestionGenerator.generate_questions_for_task(dataset, None)
        bundle = DeterministicGroundTruthCalculator.build_task_bundle(dataset, self.fig_path, questions, None)

        adapter = MockBaselineVLMAdapter("UnitTest-VLM")
        report = MultimodalModelEvaluator.evaluate_task(bundle, adapter)
        
        self.assertIn("overall_accuracy_pct", report)
        self.assertIn("mean_absolute_error", report)
        self.assertIn("defect_f1_score", report)
        self.assertEqual(report["evaluation_engine"], "scikit-learn and custom verification metrics")

    def test_07_privacy_and_storage(self):
        """Tests AES-256-GCM encryption and Redis TTL session allocation."""
        mgr = EphemeralPrivacyManager()
        enc = mgr.encrypt_manuscript_payload(b"Unpublished scientific manuscript draft.")
        self.assertEqual(enc["status"], "encrypted")
        self.assertIn("nonce_hex", enc)

        session = mgr.allocate_ephemeral_session("test-session-123", ttl_seconds=1800)
        self.assertEqual(session["isolation_mode"], "Docker Isolated Container")
        self.assertEqual(session["cache_layer"], "Redis TTL")
        self.assertEqual(session["storage_layer"], "PostgreSQL (Ephemeral Record)")

if __name__ == "__main__":
    unittest.main()
