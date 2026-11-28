from typing import List, Dict, Any
from ..models.schemas import PublicationReadiness, PublicationReadinessCategory

class ReadinessEngine:
    """
    Computes transparent publication-readiness metrics across 6 academic dimensions:
    Novelty, Methodology, Experiments, Figures, Writing, Reproducibility.
    """
    
    @classmethod
    def calculate_readiness(cls) -> PublicationReadiness:
        categories = [
            PublicationReadinessCategory(
                category="Research Novelty",
                score=86,
                benchmark_average=72,
                weight=0.20,
                status="Strong",
                strengths=[
                    "Novel conceptual decoupling of visual defect injection and programmatic ground-truth answer calculation.",
                    "Timely address of multimodal benchmark saturation and hallucination in chart understanding."
                ],
                weaknesses=[
                    "Need to clearly differentiate from PlotQA and ChartQA in the Literature Review."
                ],
                action_items=[
                    "Add a comparative distinction matrix contrasting REVISAI with existing chart benchmarks in Section 2."
                ]
            ),
            PublicationReadinessCategory(
                category="Methodological Soundness",
                score=78,
                benchmark_average=74,
                weight=0.20,
                status="Needs Revision",
                strengths=[
                    "Mathematically sound formulation of multi-scale attention weighting.",
                    "Clear modular pipeline separating document extraction from reviewer simulation."
                ],
                weaknesses=[
                    "Lack of computational complexity analysis for high-resolution input figures.",
                    "Absence of hyperparameter sensitivity analysis for loss coefficient λ."
                ],
                action_items=[
                    "State the O(N^2) memory complexity and introduce local spatial windowing in Section 3.2.",
                    "Conduct a 1D grid search over λ ∈ [0.01, 1.0] and add the variance curve to Appendix."
                ]
            ),
            PublicationReadinessCategory(
                category="Experimental Validation",
                score=68,
                benchmark_average=70,
                weight=0.25,
                status="Critical Gap",
                strengths=[
                    "Thorough baseline comparisons against ResNet-50, ViT-B/16, and Swin Transformer.",
                    "Systematic ablation study isolating individual loss terms and attention modules."
                ],
                weaknesses=[
                    "No standard deviations (± σ) or p-values reported across random seeds.",
                    "Validation loss overfitting inflection in Figure 2 left unaddressed."
                ],
                action_items=[
                    "Re-run training across 5 random seeds and calculate paired t-test p-values for Table 1.",
                    "Clarify best-checkpoint selection policy based on minimum validation loss at epoch 21."
                ]
            ),
            PublicationReadinessCategory(
                category="Scientific Figure Quality",
                score=88,
                benchmark_average=71,
                weight=0.15,
                status="Strong",
                strengths=[
                    "Zero-baseline properly preserved in bar charts and convergence plots.",
                    "Distinct marker styles and color palettes ensure high legibility in print."
                ],
                weaknesses=[
                    "Single-run trajectories lack shaded standard deviation confidence envelopes."
                ],
                action_items=[
                    "Add translucent shaded confidence bands (± 1σ) to Figure 1 convergence curves."
                ]
            ),
            PublicationReadinessCategory(
                category="Writing & Presentation",
                score=82,
                benchmark_average=75,
                weight=0.10,
                status="Adequate",
                strengths=[
                    "Professional academic tone adhering to IEEE/ACM guidelines.",
                    "Clear section progression from problem definition to experimental findings."
                ],
                weaknesses=[
                    "Overstated claims in the abstract regarding general multimodal reasoning.",
                    "Minor grammatical typos in Equation 3 subscripting."
                ],
                action_items=[
                    "Scope abstract claims specifically to 2D scientific function plots and charts.",
                    "Proofread mathematical subscripts in Section 3."
                ]
            ),
            PublicationReadinessCategory(
                category="Reproducibility",
                score=70,
                benchmark_average=69,
                weight=0.10,
                status="Needs Revision",
                strengths=[
                    "Hardware platform (NVIDIA RTX 4090) and base optimizer (AdamW, lr=1e-4) specified."
                ],
                weaknesses=[
                    "No public repository link, anonymous code submission, or random seeds listed.",
                    "Data preprocessing scripts not provided."
                ],
                action_items=[
                    "Create an anonymous GitHub repository with reproducible docker environment and link in the footnote."
                ]
            )
        ]
        
        # Calculate weighted overall score
        overall_score = round(sum(cat.score * cat.weight for cat in categories))
        
        # Determine classification
        if overall_score >= 88:
            classification = "Ready after minor improvements"
            verdict = "Manuscript exhibits strong technical novelty and high experimental rigor. Minor polishing of notations and confidence intervals recommended prior to submission."
        elif overall_score >= 75:
            classification = "Minor revision recommended"
            verdict = "Manuscript is competitive for tier-1 venues (NeurIPS, CVPR, IEEE TPAMI) provided the authors address the highlighted statistical omissions and scope down abstract claims."
        elif overall_score >= 60:
            classification = "Major revision recommended"
            verdict = "Strong core ideas, but critical experimental gaps (lack of statistical significance tests and unaddressed validation divergence) present major rejection risks if submitted in current state."
        else:
            classification = "Significant research gaps identified"
            verdict = "Substantial methodological or empirical weaknesses require extensive additional experimental validation before manuscript is ready for peer review."

        critical_blockers = [
            "Missing statistical significance testing (paired t-test / p-values) on main Table 1.",
            "Overstated generalization claims in the Abstract.",
            "Lack of early-stopping or best-checkpoint justification for Figure 2 validation divergence."
        ]
        
        target_venues = [
            "IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)",
            "Conference on Neural Information Processing Systems (NeurIPS - Datasets & Benchmarks Track)",
            "International Conference on Computer Vision (ICCV / CVPR)",
            "ACM Transactions on Multimodal Computing"
        ]

        return PublicationReadiness(
            overall_score=overall_score,
            classification=classification,
            executive_verdict=verdict,
            categories=categories,
            critical_blockers=critical_blockers,
            recommended_target_venues=target_venues
        )
