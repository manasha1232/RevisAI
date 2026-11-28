import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, Target, Sparkles, Award, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-card-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-6 py-16 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
            Institutional Mission
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-card-foreground leading-tight">
            Scientific Integrity through Evidence-Based Evaluation
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed font-sans">
            REVISAI (Research Evaluation and Verification through Intelligent AI) was created to bridge the critical gap between superficial AI summarization and rigorous scientific peer review.
          </p>
        </div>

        {/* Identity & Core Philosophy */}
        <div className="academic-card p-8 md:p-10 space-y-6 bg-card border-border">
          <div className="border-b border-border pb-4">
            <span className="text-xs font-mono uppercase text-secondary">The Guiding Philosophy</span>
            <h2 className="font-serif font-bold text-xl text-card-foreground mt-1">
              "Research. Review. Refine."
            </h2>
          </div>

          <div className="space-y-4 text-xs md:text-sm text-secondary leading-relaxed font-sans">
            <p>
              Academic preprints are proliferating at unprecedented scale. While open access has accelerated scientific dissemination, peer-review pipelines at leading venues (NeurIPS, CVPR, IEEE TPAMI, Nature Machine Intelligence) face unprecedented reviewer fatigue.
            </p>
            <p>
              Current AI solutions fail scientific authors because they operate as shallow chatbots: they hallucinate citations, overlook unwindowed attention scaling flaws, and fail to notice that an experimental graph uses a truncated 91%-96% Y-axis that exaggerates minute variance.
            </p>
            <p>
              REVISAI was engineered as an evidence-linked intelligence platform. Its foundational innovation is tying research claims directly to underlying data arrays, verifying percentage-point baseline calculations, simulating multi-angle academic peer reviews, and synthesizing controlled visual benchmarks through our Synthetic Scientific Figure Factory (Track 02).
            </p>
          </div>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="academic-card p-6 space-y-3">
            <div className="w-9 h-9 rounded bg-primary-light flex items-center justify-center text-primary font-bold">
              01
            </div>
            <h3 className="font-serif font-bold text-base text-card-foreground">
              Zero Hallucination Ground Truth
            </h3>
            <p className="text-xs text-secondary leading-relaxed font-sans">
              All synthetic benchmark reference answers are calculated mathematically from NumPy datasets. We never ask an LLM to invent the answer key.
            </p>
          </div>

          <div className="academic-card p-6 space-y-3">
            <div className="w-9 h-9 rounded bg-primary-light flex items-center justify-center text-primary font-bold">
              02
            </div>
            <h3 className="font-serif font-bold text-base text-card-foreground">
              Editorial Academic Aesthetics
            </h3>
            <p className="text-xs text-secondary leading-relaxed font-sans">
              No purple neon gradients, glowing AI orbs, or floating decorative bubbles. Built with typography hierarchy, thin borders, and restrained academic palettes.
            </p>
          </div>

          <div className="academic-card p-6 space-y-3">
            <div className="w-9 h-9 rounded bg-primary-light flex items-center justify-center text-primary font-bold">
              03
            </div>
            <h3 className="font-serif font-bold text-base text-card-foreground">
              Empirical Peer Review Parity
            </h3>
            <p className="text-xs text-secondary leading-relaxed font-sans">
              Simulating 3 distinct reviewer personas (Methodology, Experimental, Contribution) ensures manuscripts are challenged from all peer-review angles before formal submission.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
