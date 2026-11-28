import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Users, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation, ReviewerAssessment, ReviewerQuestion } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const ReviewerPanelPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const manuscriptId = id || 'rev-sample-01';

  const [evaluation, setEvaluation] = useState<FullManuscriptEvaluation | null>(null);
  const [selectedReviewerId, setSelectedReviewerId] = useState<string>('rev_1');
  const [activeQuestionId, setActiveQuestionId] = useState<string>('r1_q1');
  
  // Author response state
  const [responseInputs, setResponseInputs] = useState<Record<string, string>>({
    r1_q1: "We acknowledge the quadratic complexity concern in Eq 4. To resolve this, we will incorporate local windowed spatial attention (8x8 windows) prior to the multi-scale projection, reducing complexity to O(N log N) for 512x512 inputs, and document this explicitly in Section 3.2.",
    r2_q1: "We are currently conducting 5 independent random seed runs across all models. We will report mean ± standard deviation and compute two-tailed paired t-test p-values in the revised Table 1 to rigorously demonstrate statistical significance (p < 0.01).",
  });
  const [responseVerdicts, setResponseVerdicts] = useState<Record<string, { verdict: string; feedback: string }>>({});
  const [evaluatingMap, setEvaluatingMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    api.getManuscript(manuscriptId).then((data) => {
      setEvaluation(data);
    });
  }, [manuscriptId]);

  if (!evaluation) {
    return <div className="p-8 text-center text-xs font-mono text-secondary">Loading Reviewer Panel...</div>;
  }

  const selectedReviewer = evaluation.reviewers.find((r) => r.reviewer_id === selectedReviewerId) || evaluation.reviewers[0];

  const handleTestResponse = async (q: ReviewerQuestion) => {
    const text = responseInputs[q.question_id] || '';
    if (!text.trim()) return;

    setEvaluatingMap((prev) => ({ ...prev, [q.question_id]: true }));
    try {
      const result = await api.evaluateAuthorResponse(
        q.question_id,
        q.question_text,
        text,
        q.suggested_defense
      );
      setResponseVerdicts((prev) => ({ ...prev, [q.question_id]: result }));
    } catch (e) {
      console.error(e);
    } finally {
      setEvaluatingMap((prev) => ({ ...prev, [q.question_id]: false }));
    }
  };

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
            <span className="text-primary font-semibold">PEER REVIEW SIMULATOR</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-card-foreground">
            Multi-Persona Academic Peer Review Panel & Author Rebuttal
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-secondary">
          <span>Simulation Standard: </span>
          <span className="font-semibold text-primary">IEEE / ACM / NeurIPS Protocol</span>
        </div>
      </div>

      {/* 3 Reviewer Persona Cards Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {evaluation.reviewers.map((rev) => {
          const isSelected = selectedReviewer.reviewer_id === rev.reviewer_id;
          return (
            <div
              key={rev.reviewer_id}
              onClick={() => setSelectedReviewerId(rev.reviewer_id)}
              className={`academic-card p-5 cursor-pointer transition-all space-y-3 ${
                isSelected
                  ? 'border-primary ring-1 ring-primary bg-primary-light/20 shadow-card'
                  : 'hover:bg-subtle/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-secondary font-semibold">
                  {rev.reviewer_id.toUpperCase()}
                </span>
                <AcademicBadge
                  label={rev.overall_recommendation}
                  variant={rev.overall_recommendation.includes('Major') ? 'warning' : 'neutral'}
                  size="sm"
                />
              </div>

              <div>
                <h3 className="font-serif font-bold text-sm text-card-foreground">
                  {rev.reviewer_role}
                </h3>
                <p className="text-[11px] font-mono text-secondary mt-0.5">
                  {rev.persona_title}
                </p>
              </div>

              <p className="text-xs text-secondary leading-relaxed font-sans line-clamp-2">
                {rev.summary_evaluation}
              </p>

              <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-border/60">
                <span className="text-primary font-semibold">{rev.questions.length} Targeted Questions</span>
                <span className="text-secondary">{rev.major_concerns.length} Major Concerns</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Reviewer Deep Dive & Interactive Rebuttal Workstation */}
      <div className="academic-card p-6 space-y-6">
        {/* Reviewer Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <AcademicBadge label={selectedReviewer.reviewer_role} variant="primary" size="sm" />
              <span className="font-mono text-xs text-secondary">
                Recommendation: {selectedReviewer.overall_recommendation}
              </span>
            </div>
            <h2 className="font-serif font-bold text-lg text-card-foreground mt-1">
              Detailed Synthesis & Manuscript Examination
            </h2>
          </div>

          <p className="text-xs text-secondary max-w-md font-sans">
            "{selectedReviewer.summary_evaluation}"
          </p>
        </div>

        {/* Concerns Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-warning-light/40 border border-warning/30 rounded-academic space-y-2">
            <h4 className="font-serif font-bold text-xs text-warning-foreground uppercase tracking-wide">
              Major Academic Concerns
            </h4>
            <ul className="text-xs text-warning-foreground space-y-1.5 list-disc pl-4 font-sans">
              {selectedReviewer.major_concerns.map((mc, idx) => (
                <li key={idx} className="leading-relaxed">{mc}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-subtle border border-border rounded-academic space-y-2">
            <h4 className="font-serif font-bold text-xs text-secondary uppercase tracking-wide">
              Minor Revisions & Clarifications
            </h4>
            <ul className="text-xs text-secondary space-y-1.5 list-disc pl-4 font-sans">
              {selectedReviewer.minor_concerns.map((mic, idx) => (
                <li key={idx} className="leading-relaxed">{mic}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Targeted Reviewer Questions & Author Rebuttal Testbed */}
        <div className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-base text-card-foreground">
              Manuscript-Specific Reviewer Questions & Rebuttal Simulator
            </h3>
            <span className="text-[11px] font-mono text-secondary">
              Test whether your response adequately addresses the reviewer's concern
            </span>
          </div>

          <div className="space-y-6">
            {selectedReviewer.questions.map((q, qIndex) => {
              const verdictObj = responseVerdicts[q.question_id];
              const isEvaluating = evaluatingMap[q.question_id];
              const userText = responseInputs[q.question_id] || '';

              return (
                <div key={q.question_id} className="p-5 rounded-academic border border-border bg-[#FAF9F6] space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-primary">
                          Question #{qIndex + 1}
                        </span>
                        <span className="font-mono text-[10px] text-secondary">
                          Ref: {q.section_reference} (P.{q.page_number})
                        </span>
                        <AcademicBadge
                          label={q.severity}
                          variant={q.severity === 'Critical' ? 'critical' : 'warning'}
                          size="sm"
                        />
                      </div>
                      <p className="text-sm font-semibold text-card-foreground leading-snug">
                        "{q.question_text}"
                      </p>
                    </div>
                  </div>

                  {/* Supporting Evidence from Manuscript */}
                  <div className="p-3 bg-white rounded border border-border text-xs font-mono space-y-1">
                    <span className="text-secondary font-semibold">Supporting Manuscript Evidence: </span>
                    <span className="text-card-foreground">{q.evidence_from_text}</span>
                  </div>

                  {/* Recommended Academic Defense Guidance */}
                  <div className="p-3 bg-primary-light/50 rounded border border-primary/20 text-xs font-sans space-y-1">
                    <span className="text-primary font-bold">Suggested Academic Defense Strategy: </span>
                    <span className="text-secondary">{q.suggested_defense}</span>
                  </div>

                  {/* Author Rebuttal Input Box */}
                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-semibold text-card-foreground block">
                      Author Rebuttal / Revision Defense:
                    </label>
                    <textarea
                      rows={3}
                      value={userText}
                      onChange={(e) =>
                        setResponseInputs((prev) => ({
                          ...prev,
                          [q.question_id]: e.target.value,
                        }))
                      }
                      placeholder="Type your response to the reviewer here. Cite planned mathematical additions, statistical tests, or section modifications..."
                      className="w-full p-3 text-xs font-sans bg-white border border-border rounded-academic focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    />

                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-mono text-secondary">
                        {userText.length} characters
                      </span>
                      <button
                        onClick={() => handleTestResponse(q)}
                        disabled={isEvaluating || !userText.trim()}
                        className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2 rounded-academic shadow-sm transition-all disabled:opacity-50"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isEvaluating ? 'Evaluating Defense...' : 'Test Rebuttal Adequacy'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Verdict & Feedback Card */}
                  {verdictObj && (
                    <div
                      className={`p-4 rounded-academic border space-y-1.5 transition-all ${
                        verdictObj.verdict === 'Satisfactory'
                          ? 'bg-[#EBF7EE] border-[#BCE8C7] text-[#1E6B35]'
                          : verdictObj.verdict === 'Partially Addressed'
                          ? 'bg-warning-light border-warning text-warning-foreground'
                          : 'bg-critical-light border-critical text-critical-foreground'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono font-bold">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>REBUTTAL VERDICT: {verdictObj.verdict.toUpperCase()}</span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed font-sans">
                        {verdictObj.feedback}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
