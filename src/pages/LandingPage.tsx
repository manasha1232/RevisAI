import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  ShieldCheck, 
  Shield,
  Lock,
  Cpu, 
  FileText, 
  BarChart2, 
  Users, 
  Sliders, 
  Layers,
  Clock,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-card-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 space-y-24 md:space-y-32">
        {/* HERO SECTION */}
        <section className="pt-16 md:pt-24 px-6 max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-subtle border border-border text-xs font-mono text-secondary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Track 02: Visual Task Factory & Peer Review Platform</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-card-foreground leading-[1.12]">
                Your research deserves more than a quick review.
              </h1>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-primary italic">
                It deserves critical evaluation.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-secondary max-w-2xl mx-auto leading-relaxed font-sans">
              Evaluate scientific evidence, examine experimental results, detect misleading scientific figures, and prepare your manuscript for rigorous academic scrutiny.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/workspace/upload"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-6 py-3 rounded-academic shadow-sm hover:shadow transition-all"
              >
                <span>Evaluate your paper</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/private/configure"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FAF9F6] hover:bg-subtle text-primary border border-primary/40 text-sm font-medium px-6 py-3 rounded-academic transition-colors"
              >
                <Lock className="w-4 h-4 text-primary" />
                <span>Launch Private Session</span>
              </Link>
              <Link
                to="/how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-card hover:bg-subtle text-card-foreground text-sm font-medium px-6 py-3 rounded-academic border border-border transition-colors"
              >
                <span>Explore how it works</span>
              </Link>
            </div>
          </div>

          {/* DUAL EVALUATION OPTIONS (SECTION 2: STANDARD VS PRIVATE) */}
          <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Option A: Standard Evaluation */}
            <div className="academic-card p-8 bg-card border-border flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-secondary">
                    Account-Linked Evaluation
                  </span>
                  <AcademicBadge label="Persistent Workspace" variant="neutral" size="sm" />
                </div>
                <h3 className="font-serif font-bold text-xl text-card-foreground">
                  Standard Evaluation
                </h3>
                <p className="text-xs text-secondary leading-relaxed font-sans">
                  Evaluate and manage your manuscripts through your REVISAI account with long-term tracking and revision comparison.
                </p>

                <div className="pt-2 border-t border-border/60 space-y-2 text-xs font-sans">
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Persistent manuscript workspace & versioning</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Saved evaluation reports & historical audit logs</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Cross-manuscript analytics & benchmark access</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Revisit previous evaluations across academic terms</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <Link
                  to="/workspace/upload"
                  className="w-full inline-flex items-center justify-center gap-2 bg-card hover:bg-subtle text-card-foreground border border-border text-xs font-semibold py-3 rounded-academic shadow-sm transition-all"
                >
                  <span>Start Standard Evaluation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Option B: Private Evaluation */}
            <div className="academic-card p-8 bg-gradient-to-br from-[#FAF9F6] to-[#EBF4F3] border-primary/40 flex flex-col justify-between space-y-6 relative overflow-hidden shadow-card">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-primary text-[10px] font-mono font-bold uppercase tracking-wider">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Your Research. Your Session. Your Control.</span>
                  </div>
                  <AcademicBadge label="Ephemeral Sandbox" variant="primary" size="sm" />
                </div>
                <h3 className="font-serif font-bold text-xl text-card-foreground">
                  Private Evaluation
                </h3>
                <p className="text-xs text-secondary leading-relaxed font-sans">
                  Evaluate unpublished research in a temporary, isolated cloud environment without creating a permanent manuscript record.
                </p>

                <div className="pt-2 border-t border-primary/20 space-y-2 text-xs font-sans">
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Temporary cloud environment with dedicated sandbox</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Isolated document processing (PyMuPDF, OpenCV)</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span><strong>Zero permanent manuscript storage</strong> by REVISAI</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Automatic expiration & unrecoverable file shredding</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Downloadable PDF and editable DOCX reports</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-primary/20">
                <Link
                  to="/private/configure"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-semibold py-3 rounded-academic shadow-sm transition-all"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Launch Private Session</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Realistic Product Dashboard Preview */}
          <div className="mt-14 max-w-6xl mx-auto">
            <div className="academic-card p-3 md:p-4 bg-card shadow-elevation border border-[#D5D8D0] rounded-academic">
              {/* Fake Chrome / Academic Window Top */}
              <div className="h-9 bg-subtle rounded px-4 flex items-center justify-between border-b border-border text-xs font-mono text-secondary mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E0E2DC]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E0E2DC]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E0E2DC]" />
                  <span className="ml-2 font-bold text-card-foreground">REVISAI Manuscript Workspace</span>
                </div>
                <div className="hidden sm:flex items-center gap-3">
                  <span>AUDIT MODE: COMPREHENSIVE</span>
                  <span className="text-primary font-bold">READINESS: 78/100</span>
                </div>
              </div>

              {/* 3-Column Preview Simulation */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 min-h-[380px] bg-background p-3 rounded border border-border/60">
                {/* Left: Mini Document Page */}
                <div className="md:col-span-4 bg-white p-4 rounded border border-border shadow-subtle space-y-2 text-[10px] font-sans">
                  <div className="font-serif font-bold text-xs text-card-foreground border-b border-border pb-1">
                    Section 4.1: Quantitative Baseline Benchmark
                  </div>
                  <p className="text-secondary leading-snug text-justify">
                    Table 1 summarizes top-1 accuracy comparisons across 50 epochs. RevisNet reaches 94.6% top-1 accuracy...
                  </p>
                  <div className="p-2 bg-warning-light/50 border border-warning/30 rounded font-mono text-[9px] text-warning-foreground">
                    ⚠️ Flagged Reference: 94.6% vs Swin-T 92.2% (missing p-values)
                  </div>
                  <div className="p-2 bg-subtle rounded border border-border">
                    <img
                      src="/static/synthetic_figures/fig_sample_figure_1_correct.png"
                      alt="Sample Fig 1"
                      className="w-full h-auto rounded"
                    />
                  </div>
                </div>

                {/* Middle: Graph Inspection */}
                <div className="md:col-span-4 bg-white p-4 rounded border border-border shadow-subtle space-y-3">
                  <div className="flex items-center justify-between text-xs font-serif font-bold text-card-foreground">
                    <span>Figure 1: Convergence Audit</span>
                    <AcademicBadge label="Verified" variant="success" size="sm" />
                  </div>
                  <div className="text-[11px] font-mono text-secondary space-y-1">
                    <div>• X-Axis: Training Epochs (1 - 50)</div>
                    <div>• Y-Axis: Top-1 Accuracy (%)</div>
                    <div>• Scale Baseline: 50% (Non-truncated)</div>
                    <div>• Strongest Baseline: Swin-T (92.2%)</div>
                  </div>
                  <div className="p-2 bg-[#EBF7EE] text-[#1E6B35] rounded border border-[#BCE8C7] text-[10px] font-mono font-medium">
                    ✓ Verified Improvement: +2.4 percentage points
                  </div>
                </div>

                {/* Right: Reviewer Persona Comments */}
                <div className="md:col-span-4 bg-white p-4 rounded border border-border shadow-subtle space-y-3">
                  <div className="flex items-center justify-between text-xs font-serif font-bold text-card-foreground">
                    <span>Reviewer 02 (Experimental)</span>
                    <AcademicBadge label="Major Revision" variant="warning" size="sm" />
                  </div>
                  <div className="p-2.5 bg-subtle rounded text-[11px] font-sans text-secondary leading-snug">
                    "Table 1 reports mean values across 50 epochs but completely lacks standard deviations (± σ) or p-values. Were these generated from multiple seeds?"
                  </div>
                  <div className="p-2.5 bg-primary-light/50 border border-primary/20 rounded text-[11px] font-sans text-primary">
                    <strong>Author Rebuttal Simulation: </strong>
                    Defense addresses seed variance and outlines paired t-test additions.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: THE PROBLEM */}
        <section className="px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                The Academic Peer Review Crisis
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-card-foreground leading-tight">
                Understanding a paper is not the same as evaluating it.
              </h2>
              <p className="text-sm text-secondary leading-relaxed font-sans">
                Generic AI chatbots summarize paragraphs, but cannot verify if reported mathematical figures match experimental curves, whether baseline comparisons are statistically sound, or if scientific plots use misleading truncated scales.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Methodological Weaknesses', desc: 'Overlooked unwindowed attention complexity O(N²) or omitted hyperparameter sensitivity sweeps.' },
                { title: 'Inconsistent Results', desc: 'Abstract claims loosely quoting "over 5% gain" when the true margin over strongest baseline is 2.4 percentage points.' },
                { title: 'Misleading Figures', desc: 'Truncated Y-axis intervals [91%-96%] visually exaggerating tiny 0.5% variance as major breakthroughs.' },
                { title: 'Unsupported Claims', desc: 'Sweeping claims of general multimodal supremacy based on narrow 2D plot evaluations.' },
                { title: 'Insufficient Baselines', desc: 'Omitting competitive transformers or testing against deliberately weakened baselines.' },
                { title: 'Peer Review Surprise', desc: 'Receiving preventable desk rejects due to missing standard deviations and unaddressed validation divergence.' }
              ].map((prob, i) => (
                <div key={i} className="academic-card p-5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-critical" />
                    <h3 className="font-serif font-bold text-sm text-card-foreground">{prob.title}</h3>
                  </div>
                  <p className="text-xs text-secondary leading-relaxed font-sans">{prob.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: OUR APPROACH (3 INTERCONNECTED STEPS) */}
        <section className="px-6 max-w-7xl mx-auto py-12 bg-card border-y border-border">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
              Evidence-Linked Methodology
            </span>
            <h2 className="text-3xl font-serif font-bold text-card-foreground">
              A Decoupled Scientific Audit Pipeline
            </h2>
            <p className="text-sm text-secondary">
              Moving beyond superficial LLM summaries through deterministic verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4 p-6 bg-background rounded-academic border border-border">
              <div className="text-2xl font-serif font-bold text-primary">01 — Understand</div>
              <h3 className="font-serif font-bold text-lg text-card-foreground">
                Extract Research Context
              </h3>
              <p className="text-xs text-secondary leading-relaxed font-sans">
                Deconstruct the paper into formal context primitives: research problem, literature gap, mathematical formulation, datasets, and contribution claims.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-background rounded-academic border border-border">
              <div className="text-2xl font-serif font-bold text-primary">02 — Evaluate</div>
              <h3 className="font-serif font-bold text-lg text-card-foreground">
                Examine Graphs & Evidence
              </h3>
              <p className="text-xs text-secondary leading-relaxed font-sans">
                Examine scientific plots for truncated axes and missing units. Calculate true percentage-point gains over strongest baselines and flag missing statistical tests.
              </p>
            </div>

            <div className="space-y-4 p-6 bg-background rounded-academic border border-border">
              <div className="text-2xl font-serif font-bold text-primary">03 — Improve</div>
              <h3 className="font-serif font-bold text-lg text-card-foreground">
                Simulate Reviewers & Polish
              </h3>
              <p className="text-xs text-secondary leading-relaxed font-sans">
                Subject your manuscript to 3 simulated peer-reviewer personas (Methodology, Experimental, Contribution) and test your author rebuttals interactively.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: SYNTHETIC SCIENTIFIC FIGURE FACTORY (TRACK 02 HIGHLIGHT) */}
        <section className="px-6 max-w-7xl mx-auto">
          <div className="p-8 md:p-12 academic-card bg-[#FAF9F6] border-primary/40 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="bg-primary text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                    TRACK 02 INNOVATION
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                    Visual Task Factory & Multimodal Benchmarking
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-card-foreground">
                  Synthetic Scientific Figure Factory
                </h2>
                <p className="text-xs sm:text-sm text-secondary max-w-2xl font-sans leading-relaxed">
                  Generates scientific charts with controlled visual variations, formulates visual reasoning challenges, and derives mathematical reference answers programmatically—free from LLM hallucination.
                </p>
              </div>

              <Link
                to="/workspace/benchmark-lab"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-5 py-2.5 rounded-academic shadow-sm transition-all shrink-0"
              >
                <span>Launch Interactive Benchmark Lab</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Visual Defect Comparison Demonstration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-base text-card-foreground">
                  Controlled Visual Variations with Programmatic Ground Truth
                </h3>
                <p className="text-xs text-secondary leading-relaxed font-sans">
                  Unlike traditional benchmarks that use static internet charts with questionable annotations, our factory injects 8 controlled defect categories:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2.5 bg-white rounded border border-border">
                    <span className="text-primary font-bold">01.</span> Misleading Y-Axis
                  </div>
                  <div className="p-2.5 bg-white rounded border border-border">
                    <span className="text-primary font-bold">02.</span> Inverted Legends
                  </div>
                  <div className="p-2.5 bg-white rounded border border-border">
                    <span className="text-primary font-bold">03.</span> Missing Axis Labels
                  </div>
                  <div className="p-2.5 bg-white rounded border border-border">
                    <span className="text-primary font-bold">04.</span> Unit Omission
                  </div>
                  <div className="p-2.5 bg-white rounded border border-border">
                    <span className="text-primary font-bold">05.</span> Numerical Divergence
                  </div>
                  <div className="p-2.5 bg-white rounded border border-border">
                    <span className="text-primary font-bold">06.</span> Overlapping Curves
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-academic border border-border shadow-subtle space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-card-foreground">Live Factory Generated Figure</span>
                  <AcademicBadge label="Truncated Y-Scale Injected" variant="warning" size="sm" />
                </div>
                <img
                  src="/static/synthetic_figures/fig_sample_figure_1_correct.png"
                  alt="Synthetic benchmark figure"
                  className="w-full h-auto rounded border border-border"
                />
                <div className="p-2.5 bg-subtle rounded text-[11px] font-mono text-secondary">
                  <strong>Ground Truth Answer: </strong>
                  Calculated from NumPy array: RevisNet = 94.6%, Swin-T = 92.2% (Delta: +2.4 pp). Truncated axis [91%-96%] detected.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: 6 CORE CAPABILITIES */}
        <section className="px-6 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
              Platform Features
            </span>
            <h2 className="text-3xl font-serif font-bold text-card-foreground">
              Core Intelligence Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: '1. Research Context Intelligence',
                desc: 'Extracts title, abstract, problem statement, datasets, and constructs a visual relationship diagram connecting problems to claimed contributions.'
              },
              {
                icon: BarChart2,
                title: '2. Scientific Figure Intelligence',
                desc: 'Scrutinizes scientific charts for axis labels, units, readability scores, and scale integrity to identify misleading visual representation.'
              },
              {
                icon: CheckCircle2,
                title: '3. Experimental Result Verifier',
                desc: 'Calculates exact percentage-point improvements over strongest baselines, verifies arithmetic consistency, and flags omitted p-values.'
              },
              {
                icon: Users,
                title: '4. AI Peer Review Simulation',
                desc: 'Simulates 3 distinct reviewer personas (Methodology, Experimental, Contribution) with interactive author response testing.'
              },
              {
                icon: ShieldCheck,
                title: '5. Publication Readiness Score',
                desc: 'Computes transparent, section-wise scores across 6 academic dimensions with actionable submission blocker checklists.'
              },
              {
                icon: Sparkles,
                title: '6. Research Improvement Assistant',
                desc: 'Suggests concrete additional experiments, statistical tests, and draft text revisions to elevate paper competitiveness.'
              }
            ].map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div key={idx} className="academic-card p-6 space-y-3">
                  <div className="w-10 h-10 rounded bg-primary-light flex items-center justify-center text-primary border border-primary/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-card-foreground">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-secondary leading-relaxed font-sans">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION: HOW IT WORKS (6 STEPS) */}
        <section className="px-6 max-w-7xl mx-auto py-12 bg-subtle/50 border-y border-border">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
              Workflow
            </span>
            <h2 className="text-3xl font-serif font-bold text-card-foreground">
              How REVISAI Evaluates Your Research
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { step: '01', title: 'Upload Manuscript', desc: 'Securely upload PDF preprint.' },
              { step: '02', title: 'Extract Context', desc: 'Structure problem, gap & methods.' },
              { step: '03', title: 'Analyse Figures', desc: 'Audit axes, scales & units.' },
              { step: '04', title: 'Verify Results', desc: 'Compute baseline percentage points.' },
              { step: '05', title: 'Simulate Reviewers', desc: '3 academic persona critiques.' },
              { step: '06', title: 'Generate Report', desc: 'Export official PDF & DOCX.' },
            ].map((st, i) => (
              <div key={i} className="academic-card p-4 space-y-2">
                <span className="font-mono text-xl font-bold text-primary">{st.step}</span>
                <h4 className="font-serif font-bold text-xs text-card-foreground">{st.title}</h4>
                <p className="text-[11px] text-secondary font-sans leading-snug">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="px-6 max-w-5xl mx-auto text-center space-y-6 py-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-card-foreground">
            Make your research stronger before the reviewers do.
          </h2>
          <p className="text-sm text-secondary max-w-xl mx-auto font-sans leading-relaxed">
            Eliminate preventable desk rejections, verify experimental claims, and benchmark multimodal visual reasoning with mathematical precision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/workspace/upload"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-8 py-3.5 rounded-academic shadow-sm transition-all"
            >
              <span>Start Standard Evaluation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/private/configure"
              className="inline-flex items-center gap-2 bg-[#FAF9F6] hover:bg-subtle text-primary border border-primary/40 text-sm font-medium px-8 py-3.5 rounded-academic transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>Launch Private Session</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
