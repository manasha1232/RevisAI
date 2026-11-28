import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Download, 
  PlusCircle, 
  Sparkles, 
  ChevronRight, 
  Clock, 
  BarChart2, 
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const DashboardPage: React.FC = () => {
  const [manuscripts, setManuscripts] = useState<FullManuscriptEvaluation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api.listManuscripts().then((data) => {
      setManuscripts(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome & Primary Action Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-primary font-semibold mb-1">
            Academic Research Workspace
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-card-foreground">
            Good morning. Ready to strengthen your research?
          </h1>
          <p className="text-sm text-secondary mt-1">
            4 manuscripts tracked • 12 critical peer-review issues flagged • Track 02 Benchmark Lab active
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/workspace/benchmark-lab"
            className="inline-flex items-center gap-2 bg-subtle hover:bg-border text-card-foreground text-xs font-mono font-medium px-3.5 py-2 rounded-academic border border-border transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Benchmark Lab (Track 02)</span>
          </Link>
          <Link
            to="/workspace/upload"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2 rounded-academic shadow-sm transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ New Evaluation</span>
          </Link>
        </div>
      </div>

      {/* 4 Statistics Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="academic-card p-5">
          <div className="flex items-center justify-between text-secondary mb-2">
            <span className="text-xs font-mono uppercase tracking-wider">Total Manuscripts</span>
            <FileText className="w-4 h-4 text-primary" />
          </div>
          <div className="font-mono text-2xl font-bold text-card-foreground">
            04
          </div>
          <div className="text-[11px] text-secondary mt-1">
            2 Under Review • 2 Drafts
          </div>
        </div>

        <div className="academic-card p-5">
          <div className="flex items-center justify-between text-secondary mb-2">
            <span className="text-xs font-mono uppercase tracking-wider">Completed Evaluations</span>
            <CheckCircle2 className="w-4 h-4 text-[#1E6B35]" />
          </div>
          <div className="font-mono text-2xl font-bold text-card-foreground">
            03
          </div>
          <div className="text-[11px] text-[#1E6B35] font-mono mt-1">
            94.2% Audit Coverage
          </div>
        </div>

        <div className="academic-card p-5">
          <div className="flex items-center justify-between text-secondary mb-2">
            <span className="text-xs font-mono uppercase tracking-wider">Critical Issues Identified</span>
            <AlertTriangle className="w-4 h-4 text-critical" />
          </div>
          <div className="font-mono text-2xl font-bold text-critical">
            12
          </div>
          <div className="text-[11px] text-secondary mt-1">
            Statistical & scale integrity flags
          </div>
        </div>

        <div className="academic-card p-5">
          <div className="flex items-center justify-between text-secondary mb-2">
            <span className="text-xs font-mono uppercase tracking-wider">Reports Generated</span>
            <Download className="w-4 h-4 text-primary" />
          </div>
          <div className="font-mono text-2xl font-bold text-card-foreground">
            03
          </div>
          <div className="text-[11px] text-secondary mt-1">
            PDF & Editable DOCX Available
          </div>
        </div>
      </div>

      {/* Two-Column Section: Recent Manuscripts & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Manuscripts Table */}
        <div className="lg:col-span-2 academic-card overflow-hidden">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-serif font-bold text-base text-card-foreground">
                Recent Manuscripts
              </h2>
              <p className="text-xs text-secondary">
                Active academic papers undergoing peer review and evidence audits
              </p>
            </div>
            <Link
              to="/workspace/manuscripts"
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-subtle text-secondary font-mono uppercase border-b border-border text-[11px]">
                <tr>
                  <th className="py-3 px-5">Manuscript Title</th>
                  <th className="py-3 px-4">Research Domain</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Readiness</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {manuscripts.map((m) => (
                  <tr key={m.manuscript_id} className="hover:bg-subtle/50 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="font-medium text-card-foreground line-clamp-1 max-w-xs">
                        {m.title}
                      </div>
                      <div className="text-[10px] font-mono text-secondary">
                        ID: {m.manuscript_id.toUpperCase()} • 10 Pages
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-secondary">
                      {m.domain}
                    </td>
                    <td className="py-3.5 px-4">
                      <AcademicBadge label={m.status} variant="success" size="sm" />
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-primary">
                        {m.readiness?.overall_score || 78}/100
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Link
                        to={`/workspace/evaluation/${m.manuscript_id}`}
                        className="inline-flex items-center gap-1 text-primary font-mono font-semibold hover:underline"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Quick Actions & Recent Activity */}
        <div className="space-y-6">
          {/* Track 02 Highlight Card */}
          <div className="academic-card p-5 bg-gradient-to-br from-card to-[#EBF4F3] border-primary/20">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Track 02 Innovation</span>
            </div>
            <h3 className="font-serif font-bold text-base text-card-foreground mb-1">
              Synthetic Figure Factory
            </h3>
            <p className="text-xs text-secondary leading-relaxed mb-4">
              Generate controlled scientific graph defects, formulate reasoning questions, and calculate deterministic ground truth answers for multimodal benchmarking.
            </p>
            <Link
              to="/workspace/benchmark-lab"
              className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium py-2 rounded-academic shadow-sm transition-all"
            >
              <span>Launch Benchmark Lab</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Recent Activity Feed */}
          <div className="academic-card p-5">
            <h3 className="font-serif font-bold text-base text-card-foreground mb-4">
              Audit Activity Stream
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3 text-xs">
                <div className="w-2 h-2 rounded-full bg-critical mt-1.5 shrink-0" />
                <div>
                  <div className="font-medium text-card-foreground">
                    Numerical inconsistency flagged
                  </div>
                  <div className="text-[11px] text-secondary">
                    Table 1 reported 94.6% vs Swin-T 92.2% (missing p-values)
                  </div>
                  <div className="text-[10px] font-mono text-secondary mt-0.5">
                    12 mins ago • Manuscript REV-SAMPLE-01
                  </div>
                </div>
              </div>

              <div className="flex gap-3 text-xs">
                <div className="w-2 h-2 rounded-full bg-warning mt-1.5 shrink-0" />
                <div>
                  <div className="font-medium text-card-foreground">
                    Figure 2 Overfitting Inflection Detected
                  </div>
                  <div className="text-[11px] text-secondary">
                    Validation loss divergence begins at Epoch 21
                  </div>
                  <div className="text-[10px] font-mono text-secondary mt-0.5">
                    35 mins ago • Figure Extractor
                  </div>
                </div>
              </div>

              <div className="flex gap-3 text-xs">
                <div className="w-2 h-2 rounded-full bg-[#1E6B35] mt-1.5 shrink-0" />
                <div>
                  <div className="font-medium text-card-foreground">
                    3 Reviewer Personas Generated
                  </div>
                  <div className="text-[11px] text-secondary">
                    Methodology, Experimental, and Contribution Specialists
                  </div>
                  <div className="text-[10px] font-mono text-secondary mt-0.5">
                    1 hour ago • Reviewer Engine
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
