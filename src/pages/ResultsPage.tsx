import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Calculator, 
  ArrowLeft, 
  FileText, 
  Scale, 
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const manuscriptId = id || 'rev-sample-01';

  const [evaluation, setEvaluation] = useState<FullManuscriptEvaluation | null>(null);

  // Interactive baseline percentage-point calculator testbed
  const [calcProposed, setCalcProposed] = useState<number>(94.6);
  const [calcBaseline, setCalcBaseline] = useState<number>(92.2);

  useEffect(() => {
    api.getManuscript(manuscriptId).then(setEvaluation);
  }, [manuscriptId]);

  if (!evaluation) {
    return <div className="p-8 text-center text-xs font-mono text-secondary">Loading results evaluator...</div>;
  }

  const ppDiff = (calcProposed - calcBaseline).toFixed(2);
  const relDiff = (((calcProposed - calcBaseline) / calcBaseline) * 100).toFixed(2);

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
            <span className="text-primary font-semibold">NUMERICAL INTEGRITY VERIFIER</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-card-foreground">
            Experimental Result Verification & Baseline Calculations
          </h1>
        </div>
      </div>

      {/* Interactive Verification Calculator Widget */}
      <div className="academic-card p-6 bg-[#FAF9F6] border-primary/20 space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-primary" />
            <h3 className="font-serif font-bold text-sm text-card-foreground">
              Mathematical Verification: Percentage Points vs. Relative Percentage
            </h3>
          </div>
          <span className="text-xs font-mono text-secondary">Scientific Standard: IEEE / NeurIPS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div className="space-y-1">
            <label className="text-[11px] font-mono text-secondary block">
              Proposed Model Score (%):
            </label>
            <input
              type="number"
              step="0.1"
              value={calcProposed}
              onChange={(e) => setCalcProposed(Number(e.target.value))}
              className="w-full p-2 text-xs font-mono bg-white border border-border rounded"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-mono text-secondary block">
              Strongest Baseline Score (%):
            </label>
            <input
              type="number"
              step="0.1"
              value={calcBaseline}
              onChange={(e) => setCalcBaseline(Number(e.target.value))}
              className="w-full p-2 text-xs font-mono bg-white border border-border rounded"
            />
          </div>

          <div className="p-3 bg-white rounded border border-border font-mono text-center">
            <div className="text-[10px] text-secondary uppercase">Verified Delta (pp):</div>
            <div className="text-lg font-bold text-primary">+{ppDiff} pp</div>
            <div className="text-[10px] text-secondary">Percentage Points</div>
          </div>

          <div className="p-3 bg-white rounded border border-border font-mono text-center">
            <div className="text-[10px] text-secondary uppercase">Relative Gain (%):</div>
            <div className="text-lg font-bold text-card-foreground">+{relDiff}%</div>
            <div className="text-[10px] text-secondary">Relative Improvement</div>
          </div>
        </div>

        <p className="text-xs text-secondary font-sans leading-relaxed">
          <strong>Academic Distinction: </strong>
          Authors frequently confuse relative gains with absolute percentage-point differences. When comparing 94.6% vs 92.2%, the margin is <strong>2.4 percentage points</strong>, not a loose "5% gain". REVISAI flags ambiguous terminology to prevent peer-review contestation.
        </p>
      </div>

      {/* Extracted Experimental Tables Audit */}
      <div className="space-y-6">
        <h2 className="font-serif font-bold text-lg text-card-foreground">
          Audited Experimental Tables & Reproducibility Checks
        </h2>

        {evaluation.experimental_results.map((tbl) => (
          <div key={tbl.table_id} className="academic-card p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-secondary">
                  Page {tbl.page_number} • Table Extraction
                </span>
                <h3 className="font-serif font-bold text-base text-card-foreground">
                  {tbl.table_title}
                </h3>
              </div>
              <AcademicBadge
                label={tbl.statistical_significance_reported ? 'Significance Reported' : 'Statistical Tests Omitted'}
                variant={tbl.statistical_significance_reported ? 'success' : 'critical'}
                size="sm"
              />
            </div>

            {/* Models & Calculations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-3 bg-subtle rounded border border-border">
                <span className="text-secondary text-[10px] uppercase block">Models Compared:</span>
                <span className="font-semibold text-card-foreground">{tbl.models_compared.join(', ')}</span>
              </div>
              <div className="p-3 bg-subtle rounded border border-border">
                <span className="text-secondary text-[10px] uppercase block">Strongest Baseline:</span>
                <span className="font-semibold text-card-foreground">{tbl.strongest_baseline}</span>
              </div>
              <div className="p-3 bg-primary-light/50 border border-primary/20 rounded">
                <span className="text-primary text-[10px] uppercase block font-bold">Verified Improvement:</span>
                <span className="font-bold text-primary">+{tbl.verified_percentage_point_diff} percentage points</span>
              </div>
            </div>

            {/* Missing Statistical Tests Warning */}
            {tbl.missing_statistical_tests.length > 0 && (
              <div className="p-4 bg-critical-light/40 border border-critical/30 rounded-academic space-y-2">
                <div className="flex items-center gap-2 text-xs font-serif font-bold text-critical-foreground">
                  <AlertTriangle className="w-4 h-4 text-critical" />
                  <span>Missing Statistical Evidence & Significance Tests</span>
                </div>
                <ul className="text-xs text-critical-foreground list-disc pl-5 font-sans space-y-1">
                  {tbl.missing_statistical_tests.map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ul>
                <p className="text-[11px] text-critical-foreground font-sans mt-2">
                  * As statistical significance cannot be established from the single-seed values reported, additional experiments or formal hypothesis testing (p &lt; 0.05) are required before journal submission.
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
