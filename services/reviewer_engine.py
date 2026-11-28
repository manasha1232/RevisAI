from typing import List, Dict, Any, Optional
from ..models.schemas import ReviewerAssessment, ReviewerQuestion

class ReviewerEngine:
    """
    Simulates three specialized academic peer reviewers:
    1. Methodology Specialist
    2. Experimental Evaluation Specialist
    3. Research Contribution Specialist
    Includes an interactive author-response validation engine.
    """
    
    @classmethod
    def generate_reviewers(cls, context_dict: Dict[str, Any]) -> List[ReviewerAssessment]:
        reviewers: List[ReviewerAssessment] = []
        
        # --- Reviewer 1: Methodology Specialist ---
        r1_questions = [
            ReviewerQuestion(
                question_id="r1_q1",
                question_text="In Section 3.2, you formulate the multi-scale attention weighting without discussing computational scaling. How does the attention matrix memory complexity scale when visual resolution increases from 224x224 to 512x512?",
                section_reference="Section 3.2: Multi-Scale Attention Mechanism",
                page_number=3,
                severity="Major",
                evidence_from_text="Equation 4 indicates quadratic dependency O(N^2) on spatial patch length without pooling or sparse factorization.",
                suggested_defense="Clarify whether spatial downsampling or windowed local attention is utilized prior to the multi-scale cross-attention projection.",
                user_response=None,
                response_verdict=None,
                response_feedback=None
            ),
            ReviewerQuestion(
                question_id="r1_q2",
                question_text="The regularization loss hyperparameter λ is fixed at 0.15 throughout all benchmark configurations. Did you perform sensitivity analysis to prove model stability across λ ∈ [0.01, 1.0]?",
                section_reference="Section 3.4: Objective Function Formulation",
                page_number=4,
                severity="Minor",
                evidence_from_text="Hyperparameters listed in Table 3 specify λ = 0.15 without ablation or grid search justification.",
                suggested_defense="Include a 1D hyperparameter sensitivity curve showing validation performance variance across varying lambda values.",
                user_response=None,
                response_verdict=None,
                response_feedback=None
            )
        ]
        
        reviewers.append(ReviewerAssessment(
            reviewer_id="rev_1",
            reviewer_role="Methodology Specialist",
            persona_title="Senior IEEE/ACM Reviewer in Algorithmic Architectures",
            overall_recommendation="Major Revision",
            summary_evaluation="The proposed multimodal formulation is mathematically elegant and addresses a real need in scientific figure evaluation. However, the theoretical computational complexity analysis is incomplete, and sensitivity analysis regarding regularizer weighting is currently absent.",
            major_concerns=[
                "Computational complexity O(N^2) of the unwindowed multi-scale attention layer threatens scalability for high-resolution figures.",
                "Absence of hyperparameter sensitivity analysis for loss coefficients λ and γ in the joint objective."
            ],
            minor_concerns=[
                "Clarification needed on gradient clipping thresholds during early epoch training.",
                "Typos in subscript indexing in Equation (3) on Page 3."
            ],
            questions=r1_questions
        ))

        # --- Reviewer 2: Experimental Evaluation Specialist ---
        r2_questions = [
            ReviewerQuestion(
                question_id="r2_q1",
                question_text="Table 1 reports mean accuracy values across 50 epochs, but completely lacks standard deviations (± σ) or p-values. Were these results produced from a single random seed, or averaged over multiple independent trials?",
                section_reference="Section 4.1: Quantitative Benchmark Comparisons",
                page_number=5,
                severity="Critical",
                evidence_from_text="Table 1 displays deterministic scalars (e.g. 94.6% vs 92.2%) without confidence bounds or variance metrics.",
                suggested_defense="State the exact number of runs (e.g., n=5 seeds) and compute paired t-test p-values to demonstrate statistical significance (p < 0.05).",
                user_response=None,
                response_verdict=None,
                response_feedback=None
            ),
            ReviewerQuestion(
                question_id="r2_q2",
                question_text="In Figure 2, validation loss begins steadily increasing around epoch 21 while training loss continues falling. Why was training continued until epoch 40 without triggering early stopping?",
                section_reference="Section 4.3: Empirical Loss Trajectory & Overfitting Analysis",
                page_number=6,
                severity="Major",
                evidence_from_text="The validation curve displays clear inflection and divergence after epoch 21, yet final checkpoint weights are drawn from epoch 50.",
                suggested_defense="Clarify whether checkpoint selection was based on minimal validation loss (best checkpoint) rather than final epoch state.",
                user_response=None,
                response_verdict=None,
                response_feedback=None
            )
        ]

        reviewers.append(ReviewerAssessment(
            reviewer_id="rev_2",
            reviewer_role="Experimental Evaluation Specialist",
            persona_title="Senior NeurIPS/CVPR Area Chair in Empirical Benchmarks",
            overall_recommendation="Major Revision",
            summary_evaluation="The experimental protocol evaluates relevant baselines (ResNet, ViT, Swin), but suffers from standard statistical omissions: no standard deviations across multiple runs and unaddressed overfitting divergence in Figure 2.",
            major_concerns=[
                "Lack of statistical significance testing (paired t-test or Wilcoxon) to confirm that the +2.4 pp margin over Swin-T is not seed variance.",
                "Overfitting inflection at epoch 21 is unaddressed in the text; best-checkpoint selection policy is not stated."
            ],
            minor_concerns=[
                "Evaluation is restricted to synthetic 2D plots; zero-shot transfer onto real-world published arXiv PDF figures is not shown.",
                "Inference latency benchmark does not specify CPU vs GPU batch size throughput trade-offs."
            ],
            questions=r2_questions
        ))

        # --- Reviewer 3: Research Contribution Specialist ---
        r3_questions = [
            ReviewerQuestion(
                question_id="r3_q1",
                question_text="The abstract asserts that your method 'outperforms existing foundational models across all multimodal scientific reasoning'. Is this claim justified given that your benchmark only evaluates 3 synthetic 2D figure genres?",
                section_reference="Abstract & Section 5: Research Contribution Summary",
                page_number=1,
                severity="Major",
                evidence_from_text="Abstract line 14: '...surpasses all modern vision models in general scientific visual understanding.'",
                suggested_defense="Scope down the claim to specifically reference 'synthetic 2D scientific function plots, training convergence curves, and ablation charts'.",
                user_response=None,
                response_verdict=None,
                response_feedback=None
            ),
            ReviewerQuestion(
                question_id="r3_q2",
                question_text="How does your ground-truth engine fundamentally differ from recent programmatic chart evaluation frameworks such as PlotQA and ChartQA?",
                section_reference="Section 2: Related Work & Literature Gap",
                page_number=2,
                severity="Minor",
                evidence_from_text="Related work mentions PlotQA briefly but does not contrast the controlled defect injection mechanism.",
                suggested_defense="Highlight that unlike PlotQA which tests standard question answering, REVISAI specifically introduces controlled visual integrity violations (truncated axes, swapped legends) with programmatic ground-truth defect auditing.",
                user_response=None,
                response_verdict=None,
                response_feedback=None
            )
        ]

        reviewers.append(ReviewerAssessment(
            reviewer_id="rev_3",
            reviewer_role="Research Contribution Specialist",
            persona_title="Professor & Senior Editor in AI Research Integrity",
            overall_recommendation="Minor Revision",
            summary_evaluation="A timely and impactful contribution. The Synthetic Scientific Figure Factory provides a much-needed antidote to LLM benchmark saturation. The manuscript must, however, tone down sweeping generalization claims in the abstract.",
            major_concerns=[
                "Overclaimed scope in the abstract regarding general multimodal reasoning.",
                "Insufficient distinction in Section 2 from prior work on programmatic chart generation (ChartQA, PlotQA)."
            ],
            minor_concerns=[
                "Discussion of negative societal impacts or potential dual-use (e.g. generating intentionally deceptive figures) is missing."
            ],
            questions=r3_questions
        ))

        return reviewers

    @classmethod
    def evaluate_author_response(cls, question_id: str, question_text: str, user_response: str, suggested_defense: str) -> Dict[str, Any]:
        """
        Evaluates an author's proposed response to a reviewer question.
        Returns a constructive verdict and actionable recommendations.
        """
        response_clean = user_response.strip().lower()
        
        if len(response_clean) < 25:
            return {
                "verdict": "Insufficient",
                "feedback": "The response is too brief to satisfy an academic peer reviewer. Address the specific mathematical or experimental query with concrete evidence and specify exactly which manuscript section will be revised."
            }
            
        # Check if the author addresses the core issue
        keywords_satisfied = 0
        key_tokens = [t.lower() for t in suggested_defense.split() if len(t) > 4]
        for token in key_tokens:
            if token in response_clean:
                keywords_satisfied += 1
                
        satisfaction_ratio = keywords_satisfied / max(len(key_tokens), 1)
        
        if satisfaction_ratio >= 0.35 or len(response_clean) > 200:
            return {
                "verdict": "Satisfactory",
                "feedback": "Strong academic defense. You have addressed the reviewer's concern directly, provided technical reasoning, and outlined concrete revisions to the manuscript text."
            }
        else:
            return {
                "verdict": "Partially Addressed",
                "feedback": "The response acknowledges the reviewer's critique but lacks concrete supporting data. Consider adding exact numerical evidence (e.g. specifying p-values or checkpoint policies) and mentioning corresponding changes in Section 4."
            }
