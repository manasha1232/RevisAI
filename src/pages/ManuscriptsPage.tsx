import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Search, 
  Filter, 
  PlusCircle, 
  ArrowUpRight, 
  Download, 
  CheckCircle2, 
  Clock,
  Sparkles
} from 'lucide-react';
import { api } from '../services/api';
import { FullManuscriptEvaluation } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const ManuscriptsPage: React.FC = () => {
  const [manuscripts, setManuscripts] = useState<FullManuscriptEvaluation[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    api.listManuscripts().then(setManuscripts);
  }, []);

  const filtered = manuscripts.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
            Manuscript Library
          </span>
          <h1 className="text-2xl font-serif font-bold text-card-foreground mt-0.5">
            Research Manuscripts & Historical Evaluations
          </h1>
          <p className="text-xs text-secondary mt-1">
            Access, audit, and track peer-review progression across all evaluated research papers.
          </p>
        </div>

        <Link
          to="/workspace/upload"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2 rounded-academic shadow-sm transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Upload New Manuscript</span>
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="academic-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 text-secondary absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by manuscript title, domain..."
            className="w-full pl-9 pr-3 py-2 bg-subtle border border-border rounded text-xs font-sans outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-4 text-secondary">
          <span>Showing {filtered.length} of {manuscripts.length} Papers</span>
        </div>
      </div>

      {/* Manuscripts Table */}
      <div className="academic-card overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-subtle text-secondary font-mono uppercase text-[11px] border-b border-border">
            <tr>
              <th className="py-3 px-5">Manuscript Information</th>
              <th className="py-3 px-4">Research Domain</th>
              <th className="py-3 px-4">Audit Status</th>
              <th className="py-3 px-4">Readiness Score</th>
              <th className="py-3 px-4">Uploaded</th>
              <th className="py-3 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((m) => (
              <tr key={m.manuscript_id} className="hover:bg-subtle/40 transition-colors">
                <td className="py-4 px-5">
                  <div className="font-serif font-bold text-sm text-card-foreground line-clamp-1 max-w-sm">
                    {m.title}
                  </div>
                  <div className="text-[10px] font-mono text-secondary mt-0.5">
                    REV-{m.manuscript_id.toUpperCase()} • {m.page_count} Pages • {m.findings.length} Audit Findings
                  </div>
                </td>
                <td className="py-4 px-4 text-secondary font-sans">
                  {m.domain}
                </td>
                <td className="py-4 px-4">
                  <AcademicBadge label={m.status} variant="success" size="sm" />
                </td>
                <td className="py-4 px-4 font-mono font-bold text-primary">
                  {m.readiness?.overall_score || 78} / 100
                </td>
                <td className="py-4 px-4 text-secondary font-mono text-[11px]">
                  {m.uploaded_at}
                </td>
                <td className="py-4 px-5 text-right space-x-3">
                  <Link
                    to={`/workspace/evaluation/${m.manuscript_id}`}
                    className="inline-flex items-center gap-1 text-primary font-mono font-semibold hover:underline"
                  >
                    <span>Open Audit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
