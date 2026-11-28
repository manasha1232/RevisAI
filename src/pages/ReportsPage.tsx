import React, { useState } from 'react';
import { 
  Download, 
  FileText, 
  CheckCircle2, 
  FileSpreadsheet, 
  ShieldCheck, 
  Printer, 
  Share2, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { api } from '../services/api';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const ReportsPage: React.FC = () => {
  const [downloading, setDownloading] = useState<'pdf' | 'docx' | null>(null);
  const [generatedFile, setGeneratedFile] = useState<string | null>(null);

  const handleDownload = async (format: 'pdf' | 'docx') => {
    setDownloading(format);
    try {
      const res = await api.exportReport('rev-sample-01', format);
      setGeneratedFile(res.url);
      // Trigger download
      window.open(api.getStaticUrl(res.url), '_blank');
    } catch (e) {
      console.error(e);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
            Publication Deliverables
          </span>
          <h1 className="text-2xl font-serif font-bold text-card-foreground">
            Academic Evaluation Reports & Export Center
          </h1>
          <p className="text-xs text-secondary mt-1">
            Download comprehensive, publication-grade academic audit reports formatted for editorial boards and authors.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleDownload('docx')}
            disabled={downloading !== null}
            className="inline-flex items-center gap-2 bg-card hover:bg-subtle text-card-foreground text-xs font-mono font-medium px-4 py-2 rounded-academic border border-border shadow-sm transition-all"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-primary" />
            <span>{downloading === 'docx' ? 'Generating DOCX...' : 'Export DOCX (Editable)'}</span>
          </button>

          <button
            onClick={() => handleDownload('pdf')}
            disabled={downloading !== null}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2 rounded-academic shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloading === 'pdf' ? 'Compiling PDF...' : 'Download Official PDF Report'}</span>
          </button>
        </div>
      </div>

      {/* Report Document Preview Sheet */}
      <div className="academic-card p-8 md:p-12 space-y-8 shadow-card border border-border max-w-4xl mx-auto bg-white">
        {/* Report Top Header */}
        <div className="border-b-2 border-primary pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-white font-serif font-bold text-xs">
                R
              </div>
              <span className="font-serif font-bold text-xl text-card-foreground">
                REVISAI
              </span>
            </div>
            <div className="text-xs font-mono text-secondary">
              Research Evaluation and Verification through Intelligent AI
            </div>
          </div>

          <div className="text-right text-xs font-mono space-y-0.5">
            <div className="font-bold text-primary">AUDIT REPORT: REV-SAMPLE-01</div>
            <div className="text-secondary">DATE: NOVEMBER 23, 2026</div>
            <div className="text-secondary">PEER-REVIEW STANDARD: IEEE / NeurIPS</div>
          </div>
        </div>

        {/* Section 1: Manuscript Metadata */}
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-base text-card-foreground border-b border-border pb-1">
            1. Manuscript Metadata
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono p-4 bg-subtle rounded border border-border">
            <div>
              <span className="text-secondary block text-[10px]">Title:</span>
              <span className="font-semibold text-card-foreground font-sans">REVISAI Evaluation Paper</span>
            </div>
            <div>
              <span className="text-secondary block text-[10px]">Readiness Score:</span>
              <span className="font-bold text-primary">78 / 100 PTS</span>
            </div>
            <div>
              <span className="text-secondary block text-[10px]">Status:</span>
              <span className="text-warning-foreground font-semibold">Minor Revision</span>
            </div>
            <div>
              <span className="text-secondary block text-[10px]">Page Count:</span>
              <span className="text-card-foreground">10 Pages</span>
            </div>
          </div>
        </div>

        {/* Section 2: Executive Assessment */}
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-base text-card-foreground border-b border-border pb-1">
            2. Executive Peer Review Summary
          </h3>
          <p className="text-xs leading-relaxed text-secondary font-sans text-justify">
            The manuscript presents a rigorous method for multimodal scientific figure reasoning, supported by an innovative synthetic dataset generation pipeline. Numerical evaluation confirms a verified 2.4 percentage-point gain over the strongest baseline (Swin-T). However, before submission to tier-1 venues (CVPR, NeurIPS, IEEE TPAMI), the authors must address missing statistical significance bounds in experimental tables and tone down abstract claims.
          </p>
        </div>

        {/* Section 3: Dimension Scores Table */}
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-base text-card-foreground border-b border-border pb-1">
            3. Academic Dimension Breakdown
          </h3>
          <table className="w-full text-left text-xs font-mono border border-border">
            <thead className="bg-subtle text-secondary uppercase text-[10px] border-b border-border">
              <tr>
                <th className="p-2.5">Evaluation Category</th>
                <th className="p-2.5">Score</th>
                <th className="p-2.5">Benchmark Avg</th>
                <th className="p-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="p-2.5 font-sans font-medium">Research Novelty</td>
                <td className="p-2.5 font-bold text-primary">86/100</td>
                <td className="p-2.5 text-secondary">72/100</td>
                <td className="p-2.5"><AcademicBadge label="Strong" variant="success" size="sm" /></td>
              </tr>
              <tr>
                <td className="p-2.5 font-sans font-medium">Methodological Soundness</td>
                <td className="p-2.5 font-bold text-primary">78/100</td>
                <td className="p-2.5 text-secondary">74/100</td>
                <td className="p-2.5"><AcademicBadge label="Needs Revision" variant="warning" size="sm" /></td>
              </tr>
              <tr>
                <td className="p-2.5 font-sans font-medium">Experimental Validation</td>
                <td className="p-2.5 font-bold text-critical">68/100</td>
                <td className="p-2.5 text-secondary">70/100</td>
                <td className="p-2.5"><AcademicBadge label="Critical Gap" variant="critical" size="sm" /></td>
              </tr>
              <tr>
                <td className="p-2.5 font-sans font-medium">Scientific Figure Quality</td>
                <td className="p-2.5 font-bold text-primary">88/100</td>
                <td className="p-2.5 text-secondary">71/100</td>
                <td className="p-2.5"><AcademicBadge label="Strong" variant="success" size="sm" /></td>
              </tr>
              <tr>
                <td className="p-2.5 font-sans font-medium">Writing & Presentation</td>
                <td className="p-2.5 font-bold text-primary">82/100</td>
                <td className="p-2.5 text-secondary">75/100</td>
                <td className="p-2.5"><AcademicBadge label="Adequate" variant="neutral" size="sm" /></td>
              </tr>
              <tr>
                <td className="p-2.5 font-sans font-medium">Reproducibility</td>
                <td className="p-2.5 font-bold text-secondary">70/100</td>
                <td className="p-2.5 text-secondary">69/100</td>
                <td className="p-2.5"><AcademicBadge label="Needs Revision" variant="warning" size="sm" /></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Section 4: Reviewer Syntheses */}
        <div className="space-y-3">
          <h3 className="font-serif font-bold text-base text-card-foreground border-b border-border pb-1">
            4. Reviewer Panel Syntheses
          </h3>
          <div className="space-y-2 text-xs font-sans">
            <div className="p-3 bg-subtle rounded border border-border">
              <span className="font-bold text-card-foreground">Reviewer 1 (Methodology Specialist) — Major Revision: </span>
              <span className="text-secondary">Theoretical O(N^2) memory complexity in Eq 4 must be analyzed for high-res images; perform lambda hyperparameter sensitivity grid search.</span>
            </div>
            <div className="p-3 bg-subtle rounded border border-border">
              <span className="font-bold text-card-foreground">Reviewer 2 (Experimental Specialist) — Major Revision: </span>
              <span className="text-secondary">Table 1 lacks p-values and standard deviations; Figure 2 shows clear overfitting inflection after epoch 21 that must be justified.</span>
            </div>
            <div className="p-3 bg-subtle rounded border border-border">
              <span className="font-bold text-card-foreground">Reviewer 3 (Contribution Specialist) — Minor Revision: </span>
              <span className="text-secondary">Scope down abstract claims of universal multimodal superiority; distinguish specifically from PlotQA and ChartQA in related work.</span>
            </div>
          </div>
        </div>

        {/* Section 5: Actionable Revision Roadmap */}
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-base text-card-foreground border-b border-border pb-1">
            5. Actionable Revision Roadmap
          </h3>
          <ol className="list-decimal pl-5 text-xs text-secondary space-y-1.5 font-sans">
            <li>Re-run experiments with 5 random seeds; report mean ± std and paired t-test p-values in Table 1.</li>
            <li>Add shaded error confidence envelopes (± 1σ) to Figure 1 convergence curves.</li>
            <li>Clarify checkpoint selection criterion based on validation minimum at Epoch 21.</li>
            <li>Scope abstract claims from 'all scientific multimodal reasoning' to 2D scientific function plots and charts.</li>
            <li>Include anonymous GitHub link with conda environment specifications for full replication.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};
