import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { ShieldCheck, Bell, ChevronRight, UploadCloud, Download } from 'lucide-react';

export const WorkspaceLayout: React.FC = () => {
  const location = useLocation();
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentSection = pathParts[1] || 'dashboard';

  const sectionTitles: Record<string, string> = {
    dashboard: 'Workspace Overview',
    manuscripts: 'Research Manuscripts Repository',
    upload: 'New Manuscript Evaluation',
    evaluation: 'Peer Review & Evidence Verification Workspace',
    'benchmark-lab': 'Synthetic Scientific Figure Factory (Track 02)',
    reports: 'Academic Evaluation Reports',
    settings: 'Academic Credentials & API Settings',
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-14 border-b border-border bg-card px-6 flex items-center justify-between shrink-0">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-mono text-secondary">
            <Link to="/workspace/dashboard" className="hover:text-primary transition-colors">
              WORKSPACE
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-card-foreground font-semibold uppercase">
              {sectionTitles[currentSection] || currentSection}
            </span>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EBF7EE] text-[#1E6B35] text-xs font-mono border border-[#BCE8C7]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Ground Truth Verified</span>
            </div>

            <Link
              to="/workspace/upload"
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-3 py-1.5 rounded-academic shadow-sm transition-all"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>+ New Paper</span>
            </Link>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto bg-background p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
