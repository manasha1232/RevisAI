import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, User, Mail, Lock, BookOpen } from 'lucide-react';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('Dr. Manas Sharma');
  const [role, setRole] = useState('Research Scholar');
  const [domain, setDomain] = useState('Computer Science / AI');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
      <div className="mb-6 text-center space-y-1">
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

      {/* Signup Box */}
      <div className="w-full max-w-lg academic-card p-8 bg-card shadow-card space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="font-serif font-bold text-xl text-card-foreground">
            Create your academic researcher account
          </h1>
          <p className="text-xs text-secondary font-sans">
            Short onboarding for scientific authors, professors, and reviewers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-semibold text-card-foreground block">Full Name:</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Jane Doe"
                className="w-full p-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-card-foreground block">Academic Role:</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
              >
                <option>Student</option>
                <option>Research Scholar</option>
                <option>Professor</option>
                <option>Independent Researcher</option>
                <option>Academic Author</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-card-foreground block">Primary Research Domain:</label>
            <input
              type="text"
              required
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="e.g. Computer Vision, Bioinformatics, NLP"
              className="w-full p-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-card-foreground block">Institutional / Academic Email:</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@institution.edu"
              className="w-full p-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-card-foreground block">Password:</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full p-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium py-3 rounded-academic shadow-sm transition-all disabled:opacity-50 mt-3"
          >
            <span>{loading ? 'Setting up Researcher Workspace...' : 'Complete Registration & Launch Workspace'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-border text-center text-xs text-secondary font-sans">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};
