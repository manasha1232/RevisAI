import React from 'react';
import { NavLink, Link, useParams } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  BarChart2, 
  Users, 
  Cpu, 
  Download, 
  Settings, 
  CheckCircle2, 
  ChevronRight,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const activePaperId = id || 'rev-sample-01';

  const navItems = [
    {
      label: 'Overview',
      path: '/workspace/dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      label: 'My Manuscripts',
      path: '/workspace/manuscripts',
      icon: FileText,
      badge: '4',
    },
    {
      label: '+ New Evaluation',
      path: '/workspace/upload',
      icon: PlusCircle,
      highlight: true,
    },
    {
      label: 'Manuscript Workspace',
      path: `/workspace/evaluation/${activePaperId}`,
      icon: CheckCircle2,
      badge: null,
    },
    {
      label: 'Figure Analysis',
      path: `/workspace/evaluation/${activePaperId}/figures`,
      icon: BarChart2,
      badge: '3 Figs',
    },
    {
      label: 'Reviewer Panel',
      path: `/workspace/evaluation/${activePaperId}/reviewers`,
      icon: Users,
      badge: '3 Personas',
    },
    {
      label: 'Benchmark Lab',
      path: '/workspace/benchmark-lab',
      icon: Cpu,
      badge: 'TRACK 02',
      badgeColor: 'bg-primary/10 text-primary border-primary/20',
    },
    {
      label: 'Evaluation Reports',
      path: '/workspace/reports',
      icon: Download,
      badge: 'PDF / DOCX',
    },
    {
      label: 'Settings',
      path: '/workspace/settings',
      icon: Settings,
      badge: null,
    },
  ];

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col h-screen sticky top-0 shrink-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-border flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded bg-primary flex items-center justify-center text-white font-serif font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
            R
          </div>
          <div>
            <div className="font-serif font-bold text-lg text-card-foreground leading-tight">
              REVISAI
            </div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-secondary">
              Academic Intelligence
            </div>
          </div>
        </Link>
        <Link to="/" title="View Public Landing Page" className="text-secondary hover:text-card-foreground">
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* User Mini Profile */}
      <div className="px-5 py-3.5 bg-subtle/60 border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/15 text-primary flex items-center justify-center font-serif font-bold text-xs border border-primary/20">
          MS
        </div>
        <div className="truncate flex-1">
          <div className="text-xs font-semibold text-card-foreground truncate">
            Dr. Manas Sharma
          </div>
          <div className="text-[11px] font-mono text-secondary truncate">
            Research Scholar
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
        <div className="px-3 pt-2 pb-1 text-[10px] font-mono uppercase tracking-wider text-secondary">
          Core Workspace
        </div>
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-academic text-xs font-medium transition-all ${
                  item.highlight
                    ? 'bg-primary text-white hover:bg-primary-hover shadow-sm my-1'
                    : isActive
                    ? 'bg-primary-light text-primary font-semibold border border-primary/20'
                    : 'text-card-foreground hover:bg-subtle text-opacity-90'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-subtle text-secondary border border-border">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}

        <div className="px-3 pt-4 pb-1 text-[10px] font-mono uppercase tracking-wider text-secondary">
          Evaluation Engines
        </div>
        {navItems.slice(4, 7).map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-academic text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-primary-light text-primary font-semibold border border-primary/20'
                    : 'text-card-foreground hover:bg-subtle text-opacity-90'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0 text-primary" />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${item.badgeColor || 'bg-subtle text-secondary border-border'}`}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}

        <div className="px-3 pt-4 pb-1 text-[10px] font-mono uppercase tracking-wider text-secondary">
          Deliverables & Config
        </div>
        {navItems.slice(7).map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-academic text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-primary-light text-primary font-semibold border border-primary/20'
                    : 'text-card-foreground hover:bg-subtle text-opacity-90'
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-subtle text-secondary border border-border">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Track 02 Banner in Sidebar */}
      <div className="p-3 m-3 bg-[#EBF4F3] border border-primary/20 rounded-academic">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-1">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span>Track 02: Visual Factory</span>
        </div>
        <p className="text-[11px] text-secondary leading-tight mb-2">
          Synthetic visual dataset generator with deterministic ground truth calculation.
        </p>
        <Link
          to="/workspace/benchmark-lab"
          className="text-[11px] font-mono font-medium text-primary hover:underline flex items-center gap-1"
        >
          Launch Benchmark Lab <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </aside>
  );
};
