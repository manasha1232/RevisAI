import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Compass, 
  ArrowLeft, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  ArrowDown, 
  BookOpen, 
  Target,
  Sparkles
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const ContextIntelligencePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const manuscriptId = id || 'rev-sample-01';

  const [evaluation, setEvaluation] = useState<FullManuscriptEvaluation | null>(null);

  useEffect(() => {
    api.getManuscript(manuscriptId).then(setEvaluation);
  }, [manuscriptId]);

  if (!evaluation) {
    return <div className="p-8 text-center text-xs font-mono text-secondary">Loading context...</div>;
  }

  const { context } = evaluation;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-secondary">
            <Link to={`/workspace/evaluation/${manuscriptId}`} className="hover:text-primary flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Manuscript Workspace</span>
            </Link>
            <span>/</span>
            <span className="text-primary font-semibold">RESEARCH CONTEXT INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-card-foreground">
            Research Context Extraction & Evidence-Linked Graph
          </h1>
        </div>
      </div>

      {/* Relational Flow Diagram */}
      <div className="academic-card p-6 space-y-6 bg-[#FAF9F6] border-primary/20">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase text-secondary font-semibold">
              Causal Evidence Chain
            </span>
            <h2 className="font-serif font-bold text-base text-card-foreground">
              Manuscript Relational Pathway Diagram
            </h2>
          </div>
          <span className="text-xs font-mono text-primary font-semibold">
            6 Connected Stages
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 relative">
          {context.relational_graph.map((node, idx) => (
            <div key={node.id} className="academic-card p-4 flex flex-col justify-between space-y-2 relative">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="font-bold text-primary">0{idx + 1}</span>
                <span className="text-secondary">{node.stage}</span>
              </div>
              <h4 className="font-serif font-bold text-xs text-card-foreground line-clamp-2">
                {node.title}
              </h4>
              <p className="text-[11px] text-secondary font-sans leading-tight line-clamp-3">
                {node.description}
              </p>
              <div className="pt-2 border-t border-border/60">
                <AcademicBadge
                  label={node.status}
                  variant={node.status.includes('Critical') ? 'critical' : node.status.includes('Overclaimed') ? 'warning' : 'success'}
                  size="sm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Missing Context & Critical Flags */}
      {context.missing_context_flags.length > 0 && (
        <div className="academic-card p-5 border-warning/40 bg-warning-light/30 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h3 className="font-serif font-bold text-sm text-warning-foreground">
              Detected Context Incompleteness & Gaps
            </h3>
          </div>
          <ul className="space-y-1.5 text-xs text-warning-foreground list-disc pl-5 font-sans">
            {context.missing_context_flags.map((flag, fi) => (
              <li key={fi} className="leading-relaxed">{flag}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Two-Column Deep Context Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Problem, Objectives, Methodology */}
        <div className="space-y-5">
          <div className="academic-card p-5 space-y-2">
            <span className="text-[10px] font-mono text-secondary uppercase">Problem Formulation</span>
            <h3 className="font-serif font-bold text-sm text-card-foreground">Research Problem</h3>
            <p className="text-xs text-secondary leading-relaxed font-sans">{context.research_problem}</p>
          </div>

          <div className="academic-card p-5 space-y-2">
            <span className="text-[10px] font-mono text-secondary uppercase">Core Aim</span>
            <h3 className="font-serif font-bold text-sm text-card-foreground">Research Objectives</h3>
            <ul className="text-xs text-secondary space-y-1 list-disc pl-4 font-sans">
              {context.research_objectives.map((obj, oi) => (
                <li key={oi}>{obj}</li>
              ))}
            </ul>
          </div>

          <div className="academic-card p-5 space-y-2">
            <span className="text-[10px] font-mono text-secondary uppercase">Proposed Solution</span>
            <h3 className="font-serif font-bold text-sm text-card-foreground">Methodology</h3>
            <p className="text-xs text-secondary leading-relaxed font-sans">{context.proposed_methodology}</p>
          </div>
        </div>

        {/* Right Column: Datasets, Claims, Contributions */}
        <div className="space-y-5">
          <div className="academic-card p-5 space-y-2">
            <span className="text-[10px] font-mono text-secondary uppercase">Evaluation Benchmarks</span>
            <h3 className="font-serif font-bold text-sm text-card-foreground">Datasets & Baselines</h3>
            <ul className="text-xs text-secondary space-y-1 list-disc pl-4 font-sans">
              {context.datasets_used.map((ds, di) => (
                <li key={di}>{ds}</li>
              ))}
            </ul>
          </div>

          <div className="academic-card p-5 space-y-2">
            <span className="text-[10px] font-mono text-secondary uppercase">Scientific Value</span>
            <h3 className="font-serif font-bold text-sm text-card-foreground">Claimed Contributions</h3>
            <ul className="text-xs text-secondary space-y-1 list-disc pl-4 font-sans">
              {context.claimed_contributions.map((c, ci) => (
                <li key={ci}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="academic-card p-5 space-y-2">
            <span className="text-[10px] font-mono text-secondary uppercase">Terminal Takeaway</span>
            <h3 className="font-serif font-bold text-sm text-card-foreground">Conclusion</h3>
            <p className="text-xs text-secondary leading-relaxed font-sans">{context.conclusion}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
