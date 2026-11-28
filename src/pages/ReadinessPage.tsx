import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Download, 
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const ReadinessPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const manuscriptId = id || 'rev-sample-01';

  const [evaluation, setEvaluation] = useState<FullManuscriptEvaluation | null>(null);

  useEffect(() => {
    api.getManuscript(manuscriptId).then((data) => {
      setEvaluation(data);
    });
  }, [manuscriptId]);

  if (!evaluation) {
    return <div className="p-8 text-center text-xs font-mono text-secondary">Loading Publication Readiness...</div>;
  }

  const { readiness } = evaluation;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-secondary">
            <Link to={`/workspace/evaluation/${manuscriptId}`} className="hover:text-primary flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Manuscript Workspace</span>
            </Link>
            <span>/</span>
            <span className="text-primary font-semibold">READINESS AUDIT</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-card-foreground">
            Publication Readiness Assessment & Venue Suitability
          </h1>
        </div>

        <Link
          to="/workspace/reports"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2 rounded-academic shadow-sm transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Official Readiness Report</span>
        </Link>
      </div>

      {/* Main Readiness Score Banner */}
      <div className="academic-card p-6 bg-[#FAF9F6] border-primary/20 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-academic bg-white border border-primary/30 flex flex-col items-center justify-center shadow-card shrink-0">
              <span className="font-mono text-3xl font-bold text-primary">
                {readiness.overall_score}
              </span>
              <span className="font-mono text-[9px] uppercase text-secondary">
                / 100 PTS
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <AcademicBadge
                  label={readiness.classification}
                  variant={readiness.overall_score >= 80 ? 'success' : 'warning'}
                  size="md"
                />
                <span className="text-xs font-mono text-secondary">
                  Confidence: 96.4%
                </span>
              </div>
              <h2 className="font-serif font-bold text-xl text-card-foreground">
                {readiness.classification}
              </h2>
              <p className="text-xs text-secondary max-w-2xl mt-1 leading-relaxed font-sans">
                {readiness.executive_verdict}
              </p>
            </div>
          </div>

          <div className="p-4 bg-white rounded-academic border border-border text-xs font-mono space-y-2 shrink-0 md:w-72">
            <div className="font-bold text-card-foreground border-b border-border pb-1">
              Audit Transparency Note
            </div>
            <p className="text-[11px] text-secondary font-sans leading-relaxed">
              Scores are derived deterministically from transparent evaluation criteria across 6 sections. They evaluate evidence consistency, not editorial bias.
            </p>
          </div>
        </div>
      </div>

      {/* 6 Category Dimension Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {readiness.categories.map((cat) => (
          <div key={cat.category} className="academic-card p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-sm text-card-foreground">
                {cat.category}
              </h3>
              <AcademicBadge
                label={cat.status}
                variant={
                  cat.status === 'Strong'
                    ? 'success'
                    : cat.status === 'Adequate'
                    ? 'neutral'
                    : 'warning'
                }
                size="sm"
              />
            </div>

            <div className="flex items-end justify-between font-mono">
              <div>
                <span className="text-2xl font-bold text-card-foreground">{cat.score}</span>
                <span className="text-xs text-secondary"> / 100</span>
              </div>
              <span className="text-[11px] text-secondary">
                Avg: {cat.benchmark_average}% • Weight: {Math.round(cat.weight * 100)}%
              </span>
            </div>

            {/* Score Progress Bar */}
            <div className="w-full bg-subtle h-2 rounded-full overflow-hidden border border-border">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  cat.score >= 80 ? 'bg-primary' : cat.score >= 70 ? 'bg-warning' : 'bg-critical'
                }`}
                style={{ width: `${cat.score}%` }}
              />
            </div>

            {/* Strengths & Weaknesses */}
            <div className="space-y-2 text-xs pt-1">
              <div>
                <div className="text-[10px] font-mono uppercase text-[#1E6B35] font-semibold mb-0.5">
                  Verified Strength:
                </div>
                <div className="text-secondary text-[11px] leading-tight font-sans">
                  {cat.strengths[0]}
                </div>
              </div>

              {cat.weaknesses[0] && (
                <div>
                  <div className="text-[10px] font-mono uppercase text-warning-foreground font-semibold mb-0.5">
                    Identified Vulnerability:
                  </div>
                  <div className="text-secondary text-[11px] leading-tight font-sans">
                    {cat.weaknesses[0]}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Critical Blockers & Recommended Venues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="academic-card p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <AlertTriangle className="w-4 h-4 text-critical" />
            <h3 className="font-serif font-bold text-sm text-card-foreground">
              Critical Submission Blockers
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs text-secondary font-sans">
            {readiness.critical_blockers.map((b, i) => (
              <li key={i} className="flex items-start gap-2 p-2.5 bg-critical-light/40 border border-critical/20 rounded">
                <span className="text-critical font-bold mt-0.5">✕</span>
                <span className="text-critical-foreground leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="academic-card p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Award className="w-4 h-4 text-primary" />
            <h3 className="font-serif font-bold text-sm text-card-foreground">
              Recommended Target Academic Venues
            </h3>
          </div>
          <ul className="space-y-2 text-xs text-secondary font-mono">
            {readiness.recommended_target_venues.map((v, i) => (
              <li key={i} className="p-2.5 bg-subtle border border-border rounded flex items-center justify-between">
                <span className="text-card-foreground font-medium">{v}</span>
                <span className="text-[10px] text-primary">High Fit</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
