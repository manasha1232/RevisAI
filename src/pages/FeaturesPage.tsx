import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  BarChart2, 
  CheckCircle2, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  Calculator,
  Compass,
  Cpu
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export const FeaturesPage: React.FC = () => {
  const features = [
    {
      icon: Compass,
      title: '1. Research Context Intelligence',
      badge: 'Context Extraction',
      description: 'Automatically parses complex academic manuscripts into structured research primitives: research problem, objective statement, research gap, literature baseline, and claimed novelties. Builds a dynamic causal relationship graph connecting the defined problem to final experimental results.',
      bullets: [
        'Evidence-linked context graph connecting methodology to reported results',
        'Identification of missing information and unaddressed limitations',
        'Direct mapping of cited baselines against tested benchmarks'
      ]
    },
    {
      icon: BarChart2,
      title: '2. Scientific Figure Intelligence',
      badge: 'Visual Evidence Audit',
      description: 'Dedicated computer-vision engine for scientific plots. Evaluates line graphs, bar charts, scatter plots, and confusion matrices for visual integrity defects including truncated non-zero Y-axes, missing axis labels, omitted physical units, and visual overcrowding.',
      bullets: [
        'Scale integrity auditing: flags misleading ranges that exaggerate small gains',
        'Axis tick and unit completeness verification (e.g. % vs relative ratio)',
        'Print legibility and black-and-white curve distinguishability scoring'
      ]
    },
    {
      icon: Calculator,
      title: '3. Experimental Result Verification',
      badge: 'Mathematical Consistency',
      description: 'Extracts tabular experimental results to check arithmetic precision. Accurately calculates percentage-point differences over the strongest baseline (e.g., 94% vs 89% = 5 percentage points) and flags omitted statistical variance bounds (± σ) and p-values.',
      bullets: [
        'Distinguishes absolute percentage-point deltas from misleading relative gains',
        'Flags missing statistical hypothesis tests (Student t-test, Wilcoxon)',
        'Detects mathematical contradictions between tabular numbers and text descriptions'
      ]
    },
    {
      icon: Users,
      title: '4. AI Peer Review Simulation',
      badge: 'Multi-Persona Critiques',
      description: 'Simulates three independent academic reviewer personas: Methodology Specialist, Experimental Evaluation Specialist, and Research Contribution Specialist. Provides research-specific questions and includes an interactive author rebuttal simulator.',
      bullets: [
        'Three specialized personas aligned with IEEE, ACM, and NeurIPS standards',
        'Context-aware questions targeting specific equations and figures',
        'Interactive author rebuttal tester with instant adequacy verdict'
      ]
    },
    {
      icon: ShieldCheck,
      title: '5. Publication Readiness Assessment',
      badge: 'Editorial Benchmarking',
      description: 'Computes transparent, section-wise readiness scores across 6 categories: Research Novelty, Methodological Soundness, Experimental Validation, Figure Quality, Writing, and Reproducibility. Suggests target academic journals and conference venues.',
      bullets: [
        'Weighted 100-point academic readiness index with clear explanations',
        'Target venue matching across IEEE TPAMI, NeurIPS, CVPR, and ICML',
        'Critical blocker checklist of issues requiring resolution prior to submission'
      ]
    },
    {
      icon: Cpu,
      title: '6. Synthetic Scientific Figure Factory (Track 02)',
      badge: 'Track 02 Core Innovation',
      description: 'Generates controlled synthetic scientific datasets, introduces controlled visual variations (missing labels, misleading scales, swapped legends), formulates visual reasoning questions, and derives mathematical reference answers programmatically.',
      bullets: [
        'Synthetic dataset generation via NumPy & Pandas',
        'Controlled rendering of 8 visual defect categories via Matplotlib',
        'Deterministic ground-truth answer calculation free from LLM hallucination',
        'Multi-model benchmarking evaluating multimodal vision-language models'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-card-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
            Capabilities
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-card-foreground leading-tight">
            Designed for Rigorous Scientific Intelligence
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed font-sans">
            Every feature in REVISAI is built specifically for researchers, professors, and scientific authors who need evidence-based manuscript evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="academic-card p-8 space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded bg-primary-light flex items-center justify-center text-primary border border-primary/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-subtle text-secondary border border-border">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-card-foreground">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-secondary leading-relaxed font-sans">
                    {feat.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-card-foreground font-sans pt-2 border-t border-border/60">
                    {feat.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span className="text-primary font-bold">✓</span>
                        <span className="text-secondary">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border">
                  <Link
                    to="/workspace/upload"
                    className="text-xs font-mono font-semibold text-primary hover:underline flex items-center gap-1"
                  >
                    <span>Test on your paper</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};
