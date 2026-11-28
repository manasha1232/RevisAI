import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail, ShieldCheck } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('manas.researcher@academic.edu');
  const [password, setPassword] = useState('academic_secure_2026');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/workspace/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center px-4 py-12">
      {/* Brand Header */}
      <div className="mb-8 text-center space-y-2">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm">
            R
          </div>
          <span className="font-serif font-bold text-2xl text-card-foreground">
            REVISAI
          </span>
        </Link>
        <div className="text-xs font-mono uppercase text-secondary">
          Academic Research Intelligence Platform
        </div>
      </div>

      {/* Login Box */}
      <div className="w-full max-w-md academic-card p-8 bg-card shadow-card space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="font-serif font-bold text-xl text-card-foreground">
            Sign in to your research workspace
          </h1>
          <p className="text-xs text-secondary font-sans">
            Access your evaluated manuscripts and the Track 02 Benchmark Lab.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-card-foreground block">Academic Email:</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-secondary absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@university.edu"
                className="w-full pl-9 pr-3 py-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="font-semibold text-card-foreground">Password:</label>
              <span className="text-[11px] font-mono text-primary hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-secondary absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium py-3 rounded-academic shadow-sm transition-all disabled:opacity-50 mt-2"
          >
            <span>{loading ? 'Authenticating Session...' : 'Sign In to Workspace'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-border text-center text-xs text-secondary font-sans">
          Don't have an academic account yet?{' '}
          <Link to="/signup" className="text-primary font-semibold hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};
