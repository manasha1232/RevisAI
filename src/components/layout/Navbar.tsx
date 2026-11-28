import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Lock } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary font-semibold' : 'text-secondary hover:text-card-foreground';
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F8F7F3]/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-background font-serif font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
            R
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-xl tracking-tight text-card-foreground leading-none">
              REVISAI
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-secondary mt-0.5">
              Peer Review Intelligence
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link to="/how-it-works" className={`transition-colors ${isActive('/how-it-works')}`}>
            How it works
          </Link>
          <Link to="/features" className={`transition-colors ${isActive('/features')}`}>
            Features
          </Link>
          <Link to="/benchmark" className={`transition-colors flex items-center gap-1.5 ${isActive('/benchmark')}`}>
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Benchmark Lab</span>
            <span className="text-[9px] bg-primary/10 text-primary font-mono px-1.5 py-0.2 rounded border border-primary/20">
              TRACK 02
            </span>
          </Link>
          
          {/* Private Session Link with Ephemeral Badge */}
          <Link to="/private/configure" className={`transition-colors flex items-center gap-1.5 ${isActive('/private/configure')}`}>
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="font-semibold text-primary">Private Session</span>
            <span className="text-[9px] bg-[#EBF7EE] text-[#1E6B35] font-mono px-1.5 py-0.2 rounded border border-[#BCE8C7]">
              EPHEMERAL
            </span>
          </Link>

          <Link to="/about" className={`transition-colors ${isActive('/about')}`}>
            About
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-secondary hover:text-card-foreground transition-colors px-2 py-1.5"
          >
            Sign in
          </Link>
          <Link
            to="/private/configure"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#FAF9F6] hover:bg-subtle text-primary border border-primary/30 text-xs font-mono font-semibold px-3 py-2 rounded-academic transition-all"
          >
            <Lock className="w-3 h-3" />
            <span>Private Mode</span>
          </Link>
          <Link
            to="/workspace/dashboard"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2 rounded-academic shadow-sm transition-all hover:shadow"
          >
            <span>Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
};
