import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FileText, 
  Layers, 
  BarChart2, 
  Users, 
  ShieldAlert, 
  Download, 
  ExternalLink,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Compass
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation, FindingItem } from '../services/types';
import { InteractiveDocViewer } from '../components/pdf-viewer/InteractiveDocViewer';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const EvaluationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const manuscriptId = id || 'rev-sample-01';
  
  const [evaluation, setEvaluation] = useState<FullManuscriptEvaluation | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'findings' | 'context' | 'figures' | 'results' | 'reviewers' | 'readiness'>('findings');
  const [selectedFindingId, setSelectedFindingId] = useState<string | null>('fnd_1');

  useEffect(() => {
    api.getManuscript(manuscriptId).then((data) => {
      setEvaluation(data);
    });
  }, [manuscriptId]);

  if (!evaluation) {
    return <div className="p-8 text-center text-xs font-mono text-secondary">Loading manuscript evaluation...</div>;
  }

  const handleSelectFinding = (finding: FindingItem) => {
    setSelectedFindingId(finding.finding_id);
    setCurrentPage(finding.page_reference);
  };

  return (
    <div className="h-[calc(100vh-6.5rem)] flex flex-col space-y-4">
      {/* Workspace Top Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 bg-primary-light border border-primary/20 rounded">
            EVALUATION ID: {evaluation.manuscript_id.toUpperCase()}
          </span>
          <h1 className="font-serif font-bold text-base text-card-foreground truncate max-w-xl">
            {evaluation.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/workspace/reports"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-secondary hover:text-card-foreground px-3 py-1.5 rounded border border-border bg-card"
          >
            <Download className="w-3.5 h-3.5 text-primary" />
            <span>Export Report</span>
          </Link>
          <div className="px-3 py-1 rounded bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold">
            Readiness: {evaluation.readiness.overall_score}/100
          </div>
        </div>
      </div>

      {/* 3-Column Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-0">
        {/* Left/Center Column: PDF Document Viewer (7 Cols) */}
        <div className="lg:col-span-7 h-full min-h-0">
          <InteractiveDocViewer
            currentPage={currentPage}
            totalPages={evaluation.page_count}
            onPageChange={setCurrentPage}
            activeFindingPage={
              evaluation.findings.find((f) => f.finding_id === selectedFindingId)?.page_reference
            }
            manuscriptTitle={evaluation.title}
          />
        </div>

        {/* Right Column: Finding Tabs & Interactive Audit Panel (5 Cols) */}
        <div className="lg:col-span-5 h-full flex flex-col bg-card border border-border rounded-academic overflow-hidden shadow-card">
          {/* Navigation Tabs */}
          <div className="bg-subtle border-b border-border flex items-center overflow-x-auto text-xs font-mono shrink-0">
            {[
              { id: 'findings', label: `Findings (${evaluation.findings.length})` },
              { id: 'context', label: 'Context Graph' },
              { id: 'figures', label: 'Figures' },
              { id: 'results', label: 'Tables' },
              { id: 'reviewers', label: 'Reviewers' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3.5 whitespace-nowrap font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-card text-primary font-bold border-b-2 border-primary'
                    : 'text-secondary hover:text-card-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Panel Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* TAB: FINDINGS LIST */}
            {activeTab === 'findings' && (
              <div className="space-y-3">
                <div className="text-[11px] font-mono text-secondary flex justify-between">
                  <span>SELECT FINDING TO JUMP TO EVIDENCE:</span>
                  <span>{evaluation.findings.length} ISSUES AUDITED</span>
                </div>

                {evaluation.findings.map((f) => {
                  const isSelected = selectedFindingId === f.finding_id;
                  return (
                    <div
                      key={f.finding_id}
                      onClick={() => handleSelectFinding(f)}
                      className={`p-3.5 rounded-academic border cursor-pointer transition-all space-y-2 ${
                        isSelected
                          ? 'border-primary bg-primary-light/40 shadow-sm'
                          : 'border-border bg-card hover:bg-subtle/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif font-bold text-xs text-card-foreground">
                          {f.title}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono text-[10px] text-secondary">
                            Page {f.page_reference}
                          </span>
                          <AcademicBadge
                            label={f.severity}
                            variant={
                              f.severity === 'Critical'
                                ? 'critical'
                                : f.severity === 'Major'
                                ? 'warning'
                                : 'neutral'
                            }
                            size="sm"
                          />
                        </div>
                      </div>

                      <p className="text-xs text-secondary leading-relaxed font-sans">
                        {f.explanation}
                      </p>

                      <div className="p-2 bg-subtle rounded border border-border/80 text-[11px] font-mono">
                        <span className="font-semibold text-card-foreground">Evidence: </span>
                        <span className="text-secondary">{f.supporting_evidence}</span>
                      </div>

                      <div className="text-[11px] text-primary font-sans flex items-start gap-1">
                        <span className="font-bold">Recommendation:</span>
                        <span>{f.suggested_improvement}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB: CONTEXT INTELLIGENCE GRAPH */}
            {activeTab === 'context' && (
              <div className="space-y-4">
                <div className="text-xs font-mono text-secondary uppercase">
                  Problem-to-Claim Relational Graph
                </div>
                <div className="space-y-3">
                  {evaluation.context.relational_graph.map((node, index) => (
                    <div key={node.id} className="p-3 bg-subtle/60 rounded border border-border relative">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-mono font-bold text-primary">
                          0{index + 1} — {node.stage}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-card border border-border">
                          {node.status}
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-xs text-card-foreground mb-1">
                        {node.title}
                      </h4>
                      <p className="text-xs text-secondary leading-relaxed font-sans">
                        {node.description}
                      </p>
                      {node.next && (
                        <div className="flex justify-center -mb-5 mt-2">
                          <span className="text-secondary text-sm">↓</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to={`/workspace/evaluation/${manuscriptId}/context`}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    <span>Open Full Research Context Intelligence Page</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* TAB: FIGURES QUICK PREVIEW */}
            {activeTab === 'figures' && (
              <div className="space-y-4">
                <div className="text-xs font-mono text-secondary uppercase">
                  Extracted Figures ({evaluation.figures.length})
                </div>
                {evaluation.figures.map((fig) => (
                  <div key={fig.figure_id} className="p-3 bg-card border border-border rounded-academic space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-xs text-card-foreground">
                        {fig.figure_number}: {fig.title}
                      </span>
                      <button
                        onClick={() => setCurrentPage(fig.page_number)}
                        className="text-[10px] font-mono text-primary hover:underline"
                      >
                        Jump to P.{fig.page_number}
                      </button>
                    </div>
                    <img
                      src={api.getStaticUrl(fig.image_url)}
                      alt={fig.title}
                      className="w-full h-auto rounded border border-border"
                    />
                    <div className="text-[11px] text-secondary font-mono">
                      Scale: {fig.scale_integrity} • Readability: {fig.readability_score}%
                    </div>
                  </div>
                ))}
                <Link
                  to={`/workspace/evaluation/${manuscriptId}/figures`}
                  className="block text-center text-xs font-medium text-primary hover:underline pt-2"
                >
                  Go to Dedicated Figure Analysis Page →
                </Link>
              </div>
            )}

            {/* TAB: RESULTS TABLES */}
            {activeTab === 'results' && (
              <div className="space-y-4">
                <div className="text-xs font-mono text-secondary uppercase">
                  Experimental Result Verifications
                </div>
                {evaluation.experimental_results.map((res) => (
                  <div key={res.table_id} className="p-3 bg-card border border-border rounded-academic space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-xs text-card-foreground">
                        {res.table_title}
                      </span>
                      <button
                        onClick={() => setCurrentPage(res.page_number)}
                        className="text-[10px] font-mono text-primary hover:underline"
                      >
                        P.{res.page_number}
                      </button>
                    </div>
                    <div className="p-2 bg-subtle rounded text-xs font-mono">
                      <div>Baseline: {res.strongest_baseline}</div>
                      <div>Proposed: {res.proposed_model}</div>
                      <div className="font-bold text-primary">
                        Verified Delta: +{res.verified_percentage_point_diff} pp
                      </div>
                    </div>
                  </div>
                ))}
                <Link
                  to={`/workspace/evaluation/${manuscriptId}/results`}
                  className="block text-center text-xs font-medium text-primary hover:underline pt-2"
                >
                  Open Full Experimental Result Evaluator →
                </Link>
              </div>
            )}

            {/* TAB: REVIEWERS QUICK VIEW */}
            {activeTab === 'reviewers' && (
              <div className="space-y-4">
                <div className="text-xs font-mono text-secondary uppercase">
                  Reviewer Persona Recommendations
                </div>
                {evaluation.reviewers.map((rev) => (
                  <div key={rev.reviewer_id} className="p-3 bg-card border border-border rounded-academic space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-xs text-card-foreground">
                        {rev.reviewer_role}
                      </span>
                      <AcademicBadge
                        label={rev.overall_recommendation}
                        variant={rev.overall_recommendation.includes('Major') ? 'warning' : 'primary'}
                        size="sm"
                      />
                    </div>
                    <p className="text-xs text-secondary leading-relaxed font-sans">
                      {rev.summary_evaluation}
                    </p>
                  </div>
                ))}
                <Link
                  to={`/workspace/evaluation/${manuscriptId}/reviewers`}
                  className="block text-center text-xs font-medium text-primary hover:underline pt-2"
                >
                  Open Interactive Reviewer Simulator & Author Response →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
