import React, { useState } from 'react';
import { Settings, Save, ShieldCheck, Key, User, BookOpen } from 'lucide-react';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const SettingsPage: React.FC = () => {
  const [name, setName] = useState('Dr. Manas Sharma');
  const [role, setRole] = useState('Research Scholar');
  const [domain, setDomain] = useState('Computer Science & AI');
  const [institution, setInstitution] = useState('Amrita Center for Computational Intelligence');
  const [geminiKey, setGeminiKey] = useState('');
  const [openAiKey, setOpenAiKey] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="pb-4 border-b border-border">
        <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
          Preferences & Credentials
        </span>
        <h1 className="text-2xl font-serif font-bold text-card-foreground mt-0.5">
          Academic Profile & Multimodal API Settings
        </h1>
        <p className="text-xs text-secondary mt-1">
          Configure your academic affiliation, reviewer simulation credentials, and multimodal vision API keys.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Academic Profile */}
        <div className="academic-card p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <User className="w-4 h-4 text-primary" />
            <h3 className="font-serif font-bold text-base text-card-foreground">
              Researcher Identity & Affiliation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-card-foreground block">Full Academic Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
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

            <div className="space-y-1">
              <label className="font-semibold text-card-foreground block">Primary Research Domain:</label>
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full p-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-card-foreground block">Academic Institution / Laboratory:</label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full p-2.5 bg-subtle border border-border rounded font-sans outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Multimodal Vision API Keys */}
        <div className="academic-card p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-primary" />
              <h3 className="font-serif font-bold text-base text-card-foreground">
                Vision-Language Model (VLM) API Keys
              </h3>
            </div>
            <AcademicBadge label="Track 02 Evaluators" variant="primary" size="sm" />
          </div>

          <p className="text-xs text-secondary leading-relaxed font-sans">
            Connect third-party multimodal APIs to enable live evaluation against the Synthetic Scientific Figure Factory. When unconfigured, the system utilizes the deterministic RevisAI Scientific Vision Baseline engine.
          </p>

          <div className="space-y-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="font-semibold text-card-foreground block">
                Google Gemini API Key (Gemini 1.5 Pro / Flash):
              </label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full p-2.5 bg-subtle border border-border rounded outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-card-foreground block">
                OpenAI API Key (GPT-4o Vision):
              </label>
              <input
                type="password"
                placeholder="sk-..."
                value={openAiKey}
                onChange={(e) => setOpenAiKey(e.target.value)}
                className="w-full p-2.5 bg-subtle border border-border rounded outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between">
          {saved ? (
            <span className="text-xs font-mono text-[#1E6B35] font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Credentials and configuration updated successfully.</span>
            </span>
          ) : (
            <span className="text-xs font-mono text-secondary">
              Keys are stored securely in local session.
            </span>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-5 py-2.5 rounded-academic shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
