import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  FileText, 
  AlertCircle,
  CheckCircle2,
  Bookmark
} from 'lucide-react';
import { AcademicBadge } from '../ui/AcademicBadge';

interface InteractiveDocViewerProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  activeFindingPage?: number | null;
  manuscriptTitle?: string;
}

export const InteractiveDocViewer: React.FC<InteractiveDocViewerProps> = ({
  currentPage,
  totalPages = 10,
  onPageChange,
  activeFindingPage,
  manuscriptTitle = "REVISAI: Evidence-Linked Scientific Paper Evaluation",
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex flex-col h-full bg-[#E8EAE6] rounded-academic border border-border overflow-hidden shadow-inner">
      {/* Top PDF Controls Toolbar */}
      <div className="h-11 bg-card border-b border-border px-4 flex items-center justify-between shrink-0 text-xs font-mono">
        <div className="flex items-center gap-2 truncate max-w-sm">
          <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="font-sans font-semibold text-card-foreground truncate">
            {manuscriptTitle}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Page Navigator */}
          <div className="flex items-center gap-1.5 bg-subtle px-2 py-1 rounded border border-border">
            <button
              onClick={handlePrev}
              disabled={currentPage <= 1}
              className="p-0.5 hover:text-primary disabled:opacity-40"
              title="Previous Page"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 font-semibold text-card-foreground">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage >= totalPages}
              className="p-0.5 hover:text-primary disabled:opacity-40"
              title="Next Page"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-subtle px-2 py-1 rounded border border-border">
            <button
              onClick={() => setZoomLevel((z) => Math.max(75, z - 15))}
              className="p-0.5 hover:text-primary"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(150, z + 15))}
              className="p-0.5 hover:text-primary"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Document Render Container */}
      <div className="flex-1 overflow-y-auto p-6 flex justify-center items-start">
        <div
          style={{ width: `${Math.round(620 * (zoomLevel / 100))}px` }}
          className="bg-white text-[#172B3A] p-8 md:p-12 shadow-elevation border border-[#D5D8D0] min-h-[820px] transition-all duration-200 relative select-text"
        >
          {/* Header watermark / Journal header */}
          <div className="flex justify-between items-center text-[10px] font-mono text-[#71808B] border-b border-[#E6E7E3] pb-3 mb-6">
            <span>IEEE TRANSACTIONS ON PATTERN ANALYSIS & MACHINE INTELLIGENCE (PREPRINT)</span>
            <span>PAGE {currentPage} OF {totalPages}</span>
          </div>

          {/* Dynamic Academic Page Renderer */}
          {currentPage === 1 && (
            <div className="space-y-4 font-serif text-[13px] leading-relaxed">
              <div className="text-center pb-4 border-b border-border space-y-2">
                <h1 className="text-lg md:text-xl font-bold font-serif text-[#172B3A]">
                  REVISAI: Evidence-Linked Scientific Paper Evaluation & Multimodal Benchmark Factory
                </h1>
                <p className="text-xs text-[#71808B] font-sans">
                  Manas Sharma<sup>1,2</sup>, Academic Research Consortium<sup>1</sup>
                </p>
                <p className="text-[10px] text-[#71808B] font-mono">
                  <sup>1</sup>Center for Computational Intelligence, <sup>2</sup>Department of Artificial Intelligence
                </p>
              </div>

              {/* Abstract */}
              <div className={`p-4 rounded-academic border transition-all ${activeFindingPage === 1 ? 'bg-warning-light/50 border-warning' : 'bg-[#FAF9F6] border-[#E6E7E3]'}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-sans font-bold text-xs uppercase tracking-wider text-[#397D78]">
                    Abstract
                  </span>
                  {activeFindingPage === 1 && (
                    <AcademicBadge label="Finding Referenced: Overclaimed Scope" variant="warning" size="sm" />
                  )}
                </div>
                <p className="text-xs leading-relaxed text-[#172B3A] text-justify font-sans">
                  Modern vision-language models frequently hallucinate quantitative metrics and fail to identify visual integrity flaws in scientific figures. This paper introduces REVISAI, an evidence-based scientific evaluation framework with a controlled Synthetic Scientific Figure Factory that programmatically benchmarks multimodal models on visual reasoning and defect detection. Our framework simulates multi-persona academic peer reviewers and validates numerical consistency across manuscripts.
                </p>
              </div>

              {/* Introduction */}
              <div className="pt-2">
                <h3 className="font-serif font-bold text-sm text-[#172B3A] mb-2">1. Introduction</h3>
                <p className="text-xs text-[#172B3A] leading-relaxed text-justify mb-3 font-sans">
                  Scientific peer review represents the bedrock of empirical progress. Nonetheless, the exponential surge in preprint submissions has saturated editorial capacity, often resulting in superficial evaluations that overlook subtle mathematical discrepancies, misleading visual chart scales, and unverified baseline assertions.
                </p>
                <p className="text-xs text-[#172B3A] leading-relaxed text-justify font-sans">
                  Unlike conventional document extraction tools that merely generate high-level prose summaries, REVISAI models the causal relationship connecting research problems, experimental baselines, and reported graphical evidence.
                </p>
              </div>
            </div>
          )}

          {currentPage === 3 && (
            <div className="space-y-4 text-xs font-sans">
              <h3 className="font-serif font-bold text-sm text-[#172B3A] mb-2">3.2 Multi-Scale Attention Mechanism</h3>
              <p className="text-justify leading-relaxed text-[#172B3A]">
                To extract subtle visual artifacts (e.g., disconnected axis ticks, micro-font units, or irregular tick spacing), we project image feature representations across multi-resolution receptive fields. Let X denote the spatial feature map of dimensions H × W × C.
              </p>

              <div className={`p-4 rounded border font-mono text-xs text-center my-4 ${activeFindingPage === 3 ? 'bg-warning-light border-warning' : 'bg-subtle border-border'}`}>
                <div className="text-[11px] text-secondary mb-1">Equation (4): Multi-Scale Cross-Attention</div>
                <div className="font-bold text-primary text-sm py-1">
                  Attention(Q, K, V) = softmax((Q K<sup>T</sup>) / √d<sub>k</sub>) V + λ R(X)
                </div>
                {activeFindingPage === 3 && (
                  <div className="mt-2 text-[10px] text-warning-foreground font-sans font-medium">
                    ⚠️ Finding Ref: Unwindowed attention exhibits O(N²) memory scaling at high resolutions.
                  </div>
                )}
              </div>

              <p className="text-justify leading-relaxed text-[#172B3A]">
                Here λ denotes the regularization coefficient balancing evidence preservation and spatial alignment. Hyperparameter λ is initially set to 0.15 across all experimental configurations.
              </p>
            </div>
          )}

          {currentPage === 4 && (
            <div className="space-y-4 text-xs font-sans">
              <h3 className="font-serif font-bold text-sm text-[#172B3A] mb-2">4. Experimental Convergence Evaluation</h3>
              <p className="text-justify leading-relaxed text-[#172B3A]">
                We assess model learning trajectories across 50 training epochs. Figure 1 plots top-1 accuracy curves for ResNet-50, ViT-B/16, Swin-T, and RevisNet (Ours).
              </p>

              <div className="p-3 bg-[#F8F7F3] border border-border rounded-academic my-4">
                <img
                  src="/static/synthetic_figures/fig_sample_figure_1_correct.png"
                  alt="Figure 1: Benchmark Convergence Across 50 Training Epochs"
                  className="w-full h-auto rounded border border-border"
                />
                <div className="mt-2 text-[11px] text-secondary font-serif">
                  <span className="font-bold text-card-foreground">Figure 1: </span>
                  Benchmark Convergence Across 50 Training Epochs. RevisNet reaches asymptotic accuracy (94.6%) substantially faster than standard vision backbones.
                </div>
              </div>
            </div>
          )}

          {currentPage === 5 && (
            <div className="space-y-4 text-xs font-sans">
              <h3 className="font-serif font-bold text-sm text-[#172B3A] mb-2">4.1 Quantitative Baseline Comparisons</h3>
              <p className="text-justify leading-relaxed text-[#172B3A]">
                Table 1 summarizes quantitative performance against competitive vision baselines on the scientific visual reasoning dataset.
              </p>

              <div className={`p-4 rounded-academic border my-4 ${activeFindingPage === 5 ? 'bg-critical-light border-critical' : 'bg-card border-border'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif font-bold text-xs text-card-foreground">
                    Table 1: Quantitative Evaluation on Scientific Reasoning Benchmark
                  </span>
                  {activeFindingPage === 5 && (
                    <AcademicBadge label="Critical Finding: Missing p-values" variant="critical" size="sm" />
                  )}
                </div>

                <table className="w-full text-[11px] font-mono border-collapse border border-border">
                  <thead>
                    <tr className="bg-subtle text-left border-b border-border">
                      <th className="p-2">Model Architecture</th>
                      <th className="p-2">Top-1 Acc (%)</th>
                      <th className="p-2">F1 Score (%)</th>
                      <th className="p-2">Latency (ms)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/50">
                      <td className="p-2">ResNet-50</td>
                      <td className="p-2">87.5</td>
                      <td className="p-2">84.2</td>
                      <td className="p-2">18.4</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-2">ViT-B/16</td>
                      <td className="p-2">89.8</td>
                      <td className="p-2">87.1</td>
                      <td className="p-2">32.6</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-2">Swin-T</td>
                      <td className="p-2">92.2</td>
                      <td className="p-2">90.4</td>
                      <td className="p-2">28.9</td>
                    </tr>
                    <tr className="bg-primary/5 font-bold text-primary">
                      <td className="p-2">RevisNet (Ours)</td>
                      <td className="p-2">94.6</td>
                      <td className="p-2">93.8</td>
                      <td className="p-2">24.5</td>
                    </tr>
                  </tbody>
                </table>

                {activeFindingPage === 5 && (
                  <p className="mt-2 text-[10px] text-critical-foreground font-sans">
                    🚨 Audit Note: Values are scalar points without standard deviations (± σ) or paired t-test statistical significance.
                  </p>
                )}
              </div>
            </div>
          )}

          {currentPage === 6 && (
            <div className="space-y-4 text-xs font-sans">
              <h3 className="font-serif font-bold text-sm text-[#172B3A] mb-2">4.3 Overfitting Analysis & Regularization</h3>
              <p className="text-justify leading-relaxed text-[#172B3A]">
                To examine generalization robustness, we observe training vs validation loss trajectories over 40 epochs.
              </p>

              <div className={`p-3 bg-[#F8F7F3] border rounded-academic my-4 ${activeFindingPage === 6 ? 'border-warning ring-1 ring-warning' : 'border-border'}`}>
                <img
                  src="/static/synthetic_figures/fig_sample_figure_2_correct.png"
                  alt="Figure 2: Empirical Loss Trajectory & Overfitting Inflection Profile"
                  className="w-full h-auto rounded border border-border"
                />
                <div className="mt-2 text-[11px] text-secondary font-serif">
                  <span className="font-bold text-card-foreground">Figure 2: </span>
                  Empirical Loss Trajectory & Overfitting Profile. Validation divergence begins at Epoch 21.
                </div>
              </div>
            </div>
          )}

          {currentPage > 6 && (
            <div className="space-y-4 text-xs font-sans">
              <h3 className="font-serif font-bold text-sm text-[#172B3A] mb-2">Section {currentPage}: Ablation & Discussion</h3>
              <p className="text-justify leading-relaxed text-[#172B3A]">
                Component-wise ablation demonstrates the necessity of multimodal feature fusion. Table 2 details performance drops when individual components are removed from the full pipeline.
              </p>
              <div className="p-3 bg-[#F8F7F3] border border-border rounded-academic my-4">
                <img
                  src="/static/synthetic_figures/fig_sample_figure_3_correct.png"
                  alt="Figure 3: Ablation Analysis"
                  className="w-full h-auto rounded border border-border"
                />
                <div className="mt-2 text-[11px] text-secondary font-serif">
                  <span className="font-bold text-card-foreground">Figure 3: </span>
                  Ablation bar chart isolating architectural contributions.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
