import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border mt-24 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-border">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded bg-primary flex items-center justify-center text-background font-serif font-bold text-sm">
                R
              </div>
              <span className="font-serif font-bold text-lg text-card-foreground">
                REVISAI
              </span>
            </div>
            <p className="text-secondary text-sm max-w-sm leading-relaxed">
              Research Evaluation and Verification through Intelligent AI. A rigorous multimodal peer review and evidence verification platform designed for academic researchers, professors, and scientific authors.
            </p>
            <div className="text-xs font-mono text-secondary pt-2">
              <span>Primary Hackathon Track: </span>
              <span className="text-primary font-semibold">Track 02 — Visual Task Factory</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-card-foreground mb-4">Product Platform</h4>
            <ul className="space-y-2.5 text-sm text-secondary">
              <li><Link to="/workspace/upload" className="hover:text-primary transition-colors">Manuscript Evaluation</Link></li>
              <li><Link to="/workspace/benchmark-lab" className="hover:text-primary transition-colors">Synthetic Figure Factory</Link></li>
              <li><Link to="/workspace/evaluation/rev-sample-01/reviewers" className="hover:text-primary transition-colors">Peer Review Simulation</Link></li>
              <li><Link to="/workspace/evaluation/rev-sample-01/results" className="hover:text-primary transition-colors">Numerical Result Verifier</Link></li>
              <li><Link to="/workspace/reports" className="hover:text-primary transition-colors">Academic Report Export</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-card-foreground mb-4">Methodology & Science</h4>
            <ul className="space-y-2.5 text-sm text-secondary">
              <li><Link to="/how-it-works" className="hover:text-primary transition-colors">6-Stage Audit Workflow</Link></li>
              <li><Link to="/benchmark" className="hover:text-primary transition-colors">Visual Defect Taxonomy</Link></li>
              <li><Link to="/features" className="hover:text-primary transition-colors">Ground-Truth Calculation</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Academic Advisory Board</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-card-foreground mb-4">Academic Venues</h4>
            <ul className="space-y-2.5 text-sm text-secondary">
              <li><span className="hover:text-card-foreground transition-colors">IEEE TPAMI Standards</span></li>
              <li><span className="hover:text-card-foreground transition-colors">NeurIPS Benchmarks Track</span></li>
              <li><span className="hover:text-card-foreground transition-colors">CVPR & ICCV Guidelines</span></li>
              <li><span className="hover:text-card-foreground transition-colors">ICML Reproducibility Checklist</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-secondary font-mono">
          <div>
            © 2026 REVISAI Platform. All academic evaluations generated with deterministic ground-truth verification.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-card-foreground transition-colors cursor-pointer">Privacy & Data Ethics</span>
            <span className="hover:text-card-foreground transition-colors cursor-pointer">Terms of Academic Usage</span>
            <span className="hover:text-card-foreground transition-colors cursor-pointer">Reproducibility Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
