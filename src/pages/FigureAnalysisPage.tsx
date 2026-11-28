import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  BarChart2, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  ZoomIn, 
  ShieldCheck, 
  Sliders, 
  Info,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation, ExtractedFigureInfo } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const FigureAnalysisPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const manuscriptId = id || 'rev-sample-01';

  const [evaluation, setEvaluation] = useState<FullManuscriptEvaluation | null>(null);
  const [selectedFigureId, setSelectedFigureId] = useState<string>('fig_1');

  useEffect(() => {
    api.getManuscript(manuscriptId).then((data) => {
      setEvaluation(data);
    });
  }, [manuscriptId]);

  if (!evaluation) {
    return <div className="p-8 text-center text-xs font-mono text-secondary">Loading figures...</div>;
  }

  const selectedFigure = evaluation.figures.find((f) => f.figure_id === selectedFigureId) || evaluation.figures[0];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-secondary">
            <Link to={`/workspace/evaluation/${manuscriptId}`} className="hover:text-primary flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Manuscript Workspace</span>
            </Link>
            <span>/</span>
            <span className="text-primary font-semibold">SCIENTIFIC FIGURE INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-card-foreground">
            Scientific Figure Analysis & Visual Evidence Audit
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/workspace/benchmark-lab"
            className="inline-flex items-center gap-1.5 text-xs font-mono bg-primary-light border border-primary/20 text-primary px-3 py-1.5 rounded-academic hover:bg-primary/10 transition-colors"
          >
            <span>Test Figures in Benchmark Lab (Track 02)</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 3-Column Dedicated Layout: Gallery (Left) - Large Preview (Center) - Audit Findings (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Gallery of Extracted Figures (3 Cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="text-xs font-mono text-secondary uppercase tracking-wider flex justify-between">
            <span>Extracted Figures</span>
            <span>{evaluation.figures.length} Total</span>
          </div>

          <div className="space-y-3">
            {evaluation.figures.map((fig) => {
              const isSelected = selectedFigure.figure_id === fig.figure_id;
              return (
                <div
                  key={fig.figure_id}
                  onClick={() => setSelectedFigureId(fig.figure_id)}
                  className={`p-3 rounded-academic border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'border-primary bg-primary-light/30 shadow-card'
                      : 'border-border bg-card hover:bg-subtle/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif font-bold text-card-foreground">
                      {fig.figure_number}
                    </span>
                    <span className="font-mono text-[10px] text-secondary">
                      Page {fig.page_number}
                    </span>
                  </div>

                  <img
                    src={api.getStaticUrl(fig.image_url)}
                    alt={fig.title}
                    className="w-full h-24 object-cover rounded border border-border"
                  />

                  <div className="text-[11px] font-sans text-secondary line-clamp-1">
                    {fig.title}
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono pt-1 border-t border-border/50">
                    <span className="text-secondary">{fig.figure_type}</span>
                    <span className="text-primary font-bold">{fig.readability_score}% score</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CENTER COLUMN: Large Figure Preview (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="academic-card p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-secondary">
                  Page {selectedFigure.page_number} • High-Resolution Inspection
                </span>
                <h3 className="font-serif font-bold text-base text-card-foreground">
                  {selectedFigure.figure_number}: {selectedFigure.title}
                </h3>
              </div>
              <AcademicBadge
                label={selectedFigure.scale_integrity === 'valid' ? 'Scale Valid' : 'Suspicious Scale'}
                variant={selectedFigure.scale_integrity === 'valid' ? 'success' : 'critical'}
                size="sm"
              />
            </div>

            <div className="bg-[#FAF9F6] p-3 rounded-academic border border-border flex justify-center">
              <img
                src={api.getStaticUrl(selectedFigure.image_url)}
                alt={selectedFigure.title}
                className="w-full h-auto rounded border border-border shadow-subtle"
              />
            </div>

            {/* Figure Caption */}
            <div className="p-3 bg-subtle rounded border border-border/80 text-xs font-serif leading-relaxed text-[#172B3A]">
              <span className="font-bold text-card-foreground">{selectedFigure.figure_number} Caption: </span>
              {selectedFigure.caption}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Figure Evaluation & Claim Verification (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="academic-card p-5 space-y-4">
            <div className="border-b border-border pb-3">
              <span className="text-[10px] font-mono uppercase text-secondary">
                Integrity Checklist
              </span>
              <h3 className="font-serif font-bold text-sm text-card-foreground">
                Technical Figure Attributes
              </h3>
            </div>

            {/* Attributes Grid */}
            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex justify-between p-2 rounded bg-subtle">
                <span className="text-secondary">Figure Type:</span>
                <span className="font-semibold text-card-foreground uppercase">{selectedFigure.figure_type}</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-subtle">
                <span className="text-secondary">X-Axis Label:</span>
                <span className="font-semibold text-card-foreground">{selectedFigure.axis_labels.x || 'Missing'}</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-subtle">
                <span className="text-secondary">Y-Axis Label:</span>
                <span className="font-semibold text-card-foreground">{selectedFigure.axis_labels.y || 'Missing'}</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-subtle">
                <span className="text-secondary">Units Explicit:</span>
                <span className="font-semibold text-card-foreground">
                  {selectedFigure.units_detected.y ? `${selectedFigure.units_detected.y}` : 'Omitted'}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded bg-subtle">
                <span className="text-secondary">Readability Index:</span>
                <span className="font-bold text-primary">{selectedFigure.readability_score} / 100</span>
              </div>
            </div>

            {/* Audit Findings */}
            <div className="pt-3 border-t border-border space-y-3">
              <h4 className="font-serif font-bold text-xs text-card-foreground">
                Audit Findings & Potential Concerns
              </h4>

              {selectedFigure.findings.map((f, i) => (
                <div key={i} className="p-3 bg-subtle rounded border border-border space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-card-foreground">{f.title}</span>
                    <AcademicBadge
                      label={f.severity}
                      variant={f.severity === 'Major' ? 'warning' : 'neutral'}
                      size="sm"
                    />
                  </div>
                  <p className="text-secondary text-[11px] leading-relaxed font-sans">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Claims Supported */}
            <div className="pt-3 border-t border-border space-y-2">
              <h4 className="font-serif font-bold text-xs text-card-foreground">
                Claim Consistency Verification
              </h4>
              <ul className="text-xs text-secondary space-y-1">
                {selectedFigure.claims_supported.map((claim, ci) => (
                  <li key={ci} className="p-2 bg-[#EBF7EE] text-[#1E6B35] rounded border border-[#BCE8C7] text-[11px] font-sans">
                    ✓ {claim}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
