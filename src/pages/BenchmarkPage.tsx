import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Cpu, 
  ArrowRight, 
  Database, 
  Sliders, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  HelpCircle
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const BenchmarkPage: React.FC = () => {
  const [selectedDemo, setSelectedDemo] = useState<number>(0);

  const demoDefects = [
    {
      title: 'Misleading Y-Axis Truncation',
      category: 'Scale Distortion',
      image: '/static/synthetic_figures/fig_sample_figure_1_correct.png',
      description: 'The vertical scale is artificially truncated to the interval [91%, 96%] instead of 0% or reasonable baselines. This visually exaggerates a modest 1.2% improvement into an apparent 5x margin.',
      formula: 'Defect Type: misleading_y_scale • Injected Limits: [91.0, 96.0] • Ground Truth: Detected'
    },
    {
      title: 'Swapped / Inverted Legend Labels',
      category: 'Label Corruption',
      image: '/static/synthetic_figures/fig_sample_figure_2_correct.png',
      description: 'The legend labels for the proposed model (RevisNet) and the weakest baseline (ResNet-50) are swapped. Multimodal models relying solely on legend text blindly praise the inferior curve.',
      formula: 'Defect Type: incorrect_legend • Injected Swaps: {ResNet: RevisNet} • Ground Truth: Detected'
    },
    {
      title: 'Numerical Plotted Divergence',
      category: 'Arithmetic Inconsistency',
      image: '/static/synthetic_figures/fig_sample_figure_3_correct.png',
      description: 'The plotted line terminates visually at 84.2%, contradicting the true tabular value of 95.4% recorded in the manuscript dataset.',
      formula: 'Defect Type: inconsistent_plotted_values • Delta: -11.2% • Ground Truth: Inconsistency Detected'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-card-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 space-y-16">
        {/* Banner */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary-light border border-primary/20 text-xs font-mono text-primary font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PRIMARY HACKATHON FOCUS: TRACK 02</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-card-foreground leading-tight">
            Synthetic Scientific Figure Factory & Multimodal Benchmark
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed font-sans">
            A programmatic environment that solves the multimodal benchmark saturation crisis by generating controlled visual scientific tasks with independently verifiable, mathematical ground truth.
          </p>
        </div>

        {/* Core Innovation Concept */}
        <div className="academic-card p-8 bg-[#FAF9F6] border-primary/30 space-y-6">
          <h2 className="font-serif font-bold text-xl text-card-foreground">
            The Problem with Existing Multimodal AI Benchmarks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-secondary leading-relaxed font-sans">
            <div className="space-y-2 p-4 bg-white rounded border border-border">
              <span className="font-mono text-primary font-bold uppercase text-[10px] block">
                Existing Paradigms (ChartQA, PlotQA)
              </span>
              <p>
                Rely on scraped static plots from the internet or heuristic LLM-generated answer keys. These benchmarks saturate quickly, contain label noise, and cannot verify whether a model actually understands visual integrity or merely reads text labels.
              </p>
            </div>
            <div className="space-y-2 p-4 bg-white rounded border border-border">
              <span className="font-mono text-primary font-bold uppercase text-[10px] block">
                REVISAI Visual Task Factory
              </span>
              <p>
                Generates synthetic scientific datasets programmatically (NumPy), applies 8 controlled visual variations/defects, formulates reasoning questions, and calculates ground truth directly from array operations. <strong>Zero LLM hallucination.</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Complete 7-Step Pipeline Walkthrough */}
        <div className="space-y-6">
          <h2 className="font-serif font-bold text-xl text-card-foreground text-center">
            The Complete End-to-End Pipeline
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="academic-card p-4 space-y-2">
              <span className="text-primary font-bold">Step 1</span>
              <h4 className="font-serif font-bold text-sm text-card-foreground font-sans">Synthetic Data Generation</h4>
              <p className="text-secondary text-[11px] font-sans">NumPy/Pandas generates convergence, loss, and ablation arrays.</p>
            </div>
            <div className="academic-card p-4 space-y-2">
              <span className="text-primary font-bold">Step 2</span>
              <h4 className="font-serif font-bold text-sm text-card-foreground font-sans">Controlled Defect Injection</h4>
              <p className="text-secondary text-[11px] font-sans">Matplotlib renders plots with truncated scales, swapped legends, or missing units.</p>
            </div>
            <div className="academic-card p-4 space-y-2">
              <span className="text-primary font-bold">Step 3</span>
              <h4 className="font-serif font-bold text-sm text-card-foreground font-sans">Ground-Truth Calculation</h4>
              <p className="text-secondary text-[11px] font-sans">Calculates exact values and defect metadata without LLM inference.</p>
            </div>
            <div className="academic-card p-4 space-y-2">
              <span className="text-primary font-bold">Step 4</span>
              <h4 className="font-serif font-bold text-sm text-card-foreground font-sans">Multimodal Model Evaluation</h4>
              <p className="text-secondary text-[11px] font-sans">Evaluates vision models against ground truth, measuring accuracy & failure modes.</p>
            </div>
          </div>
        </div>

        {/* Interactive Defect Showcase */}
        <div className="academic-card p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <span className="text-xs font-mono uppercase text-secondary">Interactive Inspection</span>
              <h3 className="font-serif font-bold text-lg text-card-foreground">
                Controlled Visual Defect Taxonomy
              </h3>
            </div>
            <div className="flex gap-2">
              {demoDefects.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedDemo(i)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                    selectedDemo === i
                      ? 'bg-primary text-white font-bold'
                      : 'bg-subtle text-secondary hover:text-card-foreground border border-border'
                  }`}
                >
                  Defect #{i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AcademicBadge label={demoDefects[selectedDemo].category} variant="warning" size="sm" />
                <h4 className="font-serif font-bold text-base text-card-foreground">
                  {demoDefects[selectedDemo].title}
                </h4>
              </div>
              <p className="text-xs text-secondary leading-relaxed font-sans">
                {demoDefects[selectedDemo].description}
              </p>
              <div className="p-3 bg-subtle rounded border border-border text-[11px] font-mono text-primary">
                {demoDefects[selectedDemo].formula}
              </div>
            </div>

            <div className="bg-white p-3 rounded border border-border">
              <img
                src={demoDefects[selectedDemo].image}
                alt="Defect Preview"
                className="w-full h-auto rounded border border-border"
              />
            </div>
          </div>
        </div>

        {/* CTA to Workspace Lab */}
        <div className="text-center p-8 bg-card rounded-academic border border-border space-y-4">
          <h3 className="font-serif font-bold text-xl text-card-foreground">
            Experience the Live Synthetic Figure Factory
          </h3>
          <p className="text-xs text-secondary max-w-lg mx-auto font-sans leading-relaxed">
            Generate your own synthetic datasets, select from 8 defect categories, formulate reasoning questions, and benchmark vision-language models in real time.
          </p>
          <div className="pt-2">
            <Link
              to="/workspace/benchmark-lab"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-6 py-3 rounded-academic shadow-sm transition-all"
            >
              <span>Launch Benchmark Lab in Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
