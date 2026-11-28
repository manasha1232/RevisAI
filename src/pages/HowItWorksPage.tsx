import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, FileText, BarChart2, Users, Cpu } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export const HowItWorksPage: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Document Ingestion & PDF Parsing',
      desc: 'Users upload their preprint or camera-ready manuscript. PyMuPDF processes font encodings, extracts text streams, and isolates embedded vector graphics and bitmap figures while preserving physical page positions.',
      tech: 'PyMuPDF • LayoutLM Heuristics'
    },
    {
      num: '02',
      title: 'Research Context Intelligence',
      desc: 'The extraction engine maps the paper into foundational components: Research Problem, Literature Gap, Proposed Methodology, Datasets, and Contributions. It renders a 6-stage causal relationship diagram to identify unsupported logical jumps.',
      tech: 'Context Graph Engine • Evidence Binding'
    },
    {
      num: '03',
      title: 'Scientific Figure & Scale Inspection',
      desc: 'Figures are classified by genre (line graphs, bar charts, confusion matrices). Axis ticks, units, legends, and zero-baselines are audited. Truncated Y-axes that artificially amplify minute variance are highlighted.',
      tech: 'OpenCV Contours • Axis Metric Inspector'
    },
    {
      num: '04',
      title: 'Experimental Result & Baseline Verification',
      desc: 'Tables are extracted and numerical consistency is mathematically verified. Computes exact percentage-point improvements over the strongest baseline and flags missing standard deviations (± σ) and p-values.',
      tech: 'NumPy Precision Calculator • Statistical Significance Audit'
    },
    {
      num: '05',
      title: 'Multi-Persona AI Peer Review Simulation',
      desc: 'Three specialized personas examine the paper: Reviewer 1 (Methodology Specialist), Reviewer 2 (Experimental Evaluation Specialist), and Reviewer 3 (Contribution Specialist). Authors can submit rebuttals and test their defense adequacy.',
      tech: 'Persona Engine • Interactive Author Rebuttal'
    },
    {
      num: '06',
      title: 'Publication Readiness Score & Deliverables',
      desc: 'Generates transparent section-wise ratings across 6 categories (Novelty, Methodology, Experiments, Figures, Writing, Reproducibility) and outputs downloadable official PDF and editable DOCX reports.',
      tech: 'ReportLab • python-docx Document Compiler'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-card-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-6 py-16 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
            Operational Architecture
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-card-foreground leading-tight">
            How REVISAI Evaluates Scientific Papers
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed font-sans">
            A comprehensive, transparent 6-stage audit protocol designed to elevate scientific rigor and eliminate preventable peer-review rejections.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((s, idx) => (
            <div key={idx} className="academic-card p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
              <div className="font-mono text-3xl md:text-4xl font-bold text-primary shrink-0 w-16">
                {s.num}
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="font-serif font-bold text-lg text-card-foreground">
                    {s.title}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-subtle text-secondary border border-border w-fit">
                    {s.tech}
                  </span>
                </div>
                <p className="text-xs md:text-sm text-secondary leading-relaxed font-sans">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <Link
            to="/workspace/upload"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-6 py-3 rounded-academic shadow-sm transition-all"
          >
            <span>Start an evaluation on your manuscript</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};
