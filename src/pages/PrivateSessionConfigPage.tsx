import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Shield, 
  Lock, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink, 
  Info, 
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { AcademicBadge } from '../components/ui/AcademicBadge';
import { api } from '../services/api';
import { PrivateSessionMetadata } from '../services/types';

export const PrivateSessionConfigPage: React.FC = () => {
  const navigate = useNavigate();

  const [duration, setDuration] = useState<number>(60);
  const [domain, setDomain] = useState<string>('Computer Science / AI');
  const [analysisDepth, setAnalysisDepth] = useState<string>('Comprehensive Academic Audit');
  const [enabledFeatures, setEnabledFeatures] = useState<string[]>([
    'research_context',
    'methodology_evaluation',
    'figure_analysis',
    'experimental_verification',
    'reviewer_simulation',
    'publication_readiness'
  ]);

  const [showPrivacyDetails, setShowPrivacyDetails] = useState<boolean>(false);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [createdSession, setCreatedSession] = useState<PrivateSessionMetadata | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const toggleFeature = (id: string) => {
    if (enabledFeatures.includes(id)) {
      setEnabledFeatures(enabledFeatures.filter((f) => f !== id));
    } else {
      setEnabledFeatures([...enabledFeatures, id]);
    }
  };

  const handleCreateSession = async () => {
    setIsCreating(true);
    try {
      const meta = await api.createPrivateSession({
        duration_minutes: duration,
        domain: domain,
        analysis_depth: analysisDepth,
        enabled_features: enabledFeatures
      });
      setCreatedSession(meta);
    } catch (e) {
      console.error('Failed to create private session:', e);
    } finally {
      setIsCreating(false);
    }
  };

  const copySessionUrl = () => {
    if (!createdSession) return;
    const fullUrl = `${window.location.origin}${createdSession.session_url}`;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-background text-card-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF7EE] text-[#1E6B35] border border-[#BCE8C7] text-xs font-mono font-semibold">
            <Shield className="w-3.5 h-3.5" />
            <span>EPHEMERAL CLOUD EVALUATION</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-card-foreground">
            REVISAI Private Session
          </h1>
          <p className="font-serif italic text-primary text-base">
            Your Research. Your Session. Your Control.
          </p>
          <p className="text-xs md:text-sm text-secondary font-sans leading-relaxed">
            Configure a temporary, isolated cloud environment to evaluate unpublished manuscripts without permanently storing papers in REVISAI's database.
          </p>
        </div>

        {/* Configuration Card or Generated Link Box */}
        {!createdSession ? (
          <div className="academic-card p-6 md:p-8 space-y-8 bg-card border-border shadow-card">
            {/* 1. Duration Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <h3 className="font-serif font-bold text-sm text-card-foreground">
                    1. Session Duration & Maximum Lifetime
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-secondary">Automatic Expiration Cap</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  { mins: 30, label: '30 Minutes', desc: 'Quick preprint spot check' },
                  { mins: 60, label: '1 Hour (Default)', desc: 'Full multi-reviewer audit' },
                  { mins: 120, label: '2 Hours', desc: 'Extended deep-dive analysis' },
                ].map((item) => (
                  <button
                    key={item.mins}
                    type="button"
                    onClick={() => setDuration(item.mins)}
                    className={`p-4 rounded-academic border text-left transition-all ${
                      duration === item.mins
                        ? 'border-primary bg-primary-light/40 ring-1 ring-primary'
                        : 'border-border bg-card hover:bg-subtle/50'
                    }`}
                  >
                    <div className="font-serif font-bold text-sm text-card-foreground mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-secondary font-sans">
                      {item.desc}
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-secondary font-sans leading-relaxed pt-1">
                * Note: The selected duration is the maximum session lifetime, not a guarantee of continuous AI processing. The isolated container will automatically terminate and delete temporary files when this duration elapses.
              </p>
            </div>

            {/* 2. Evaluation Settings Toggles */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <h3 className="font-serif font-bold text-sm text-card-foreground">
                    2. Active Evaluation Capabilities
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-secondary">{enabledFeatures.length} Enabled</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  { id: 'research_context', label: 'Research Context Analysis', desc: 'Problem formulation, literature gap, and causal graph' },
                  { id: 'methodology_evaluation', label: 'Methodology Evaluation', desc: 'Algorithmic scaling, hyperparameter sensitivity checks' },
                  { id: 'figure_analysis', label: 'Scientific Figure Analysis', desc: 'Axis labels, units, zero-baselines, truncated scales' },
                  { id: 'experimental_verification', label: 'Experimental Result Verification', desc: 'Percentage calculations, percentage points, missing p-values' },
                  { id: 'reviewer_simulation', label: 'AI Peer Review Simulation', desc: '3 Personas: Methodology, Experiments, Contribution' },
                  { id: 'publication_readiness', label: 'Publication Readiness Assessment', desc: '6-Category dimension radar and venue recommendation' },
                ].map((f) => {
                  const isChecked = enabledFeatures.includes(f.id);
                  return (
                    <label
                      key={f.id}
                      className={`p-3.5 rounded border flex items-start gap-3 cursor-pointer transition-all ${
                        isChecked ? 'bg-primary-light/20 border-primary/40' : 'bg-card border-border opacity-70'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleFeature(f.id)}
                        className="mt-0.5 rounded border-border text-primary focus:ring-primary"
                      />
                      <div>
                        <span className="font-semibold text-xs text-card-foreground block">
                          {f.label}
                        </span>
                        <span className="text-[11px] text-secondary font-sans">
                          {f.desc}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 3. Research Domain & Rigor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-card-foreground block">
                  Manuscript Domain:
                </label>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full p-2.5 bg-subtle border border-border rounded text-xs font-sans outline-none focus:border-primary"
                >
                  <option>Computer Science / AI</option>
                  <option>Computer Vision & Multimodal Reasoning</option>
                  <option>Bioinformatics & Computational Biology</option>
                  <option>Machine Learning Systems</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-card-foreground block">
                  Analysis Depth:
                </label>
                <select
                  value={analysisDepth}
                  onChange={(e) => setAnalysisDepth(e.target.value)}
                  className="w-full p-2.5 bg-subtle border border-border rounded text-xs font-sans outline-none focus:border-primary"
                >
                  <option>Comprehensive Academic Audit</option>
                  <option>Tier-1 Conference Simulation (NeurIPS/CVPR)</option>
                  <option>Expedited Spot Check</option>
                </select>
              </div>
            </div>

            {/* 4. Privacy Information & Transparent Disclosure */}
            <div className="p-4 bg-[#FAF9F6] border border-primary/20 rounded-academic space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary font-bold text-xs">
                  <Shield className="w-4 h-4" />
                  <span>Privacy & Deletion Architecture Disclosure</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPrivacyDetails(!showPrivacyDetails)}
                  className="text-[11px] font-mono text-primary hover:underline flex items-center gap-1"
                >
                  <span>{showPrivacyDetails ? 'Hide Details' : 'Read Infrastructure Details'}</span>
                  {showPrivacyDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
              </div>

              <p className="text-xs text-secondary leading-relaxed font-sans">
                "Your manuscript is processed in a temporary isolated environment. REVISAI does not create a permanent manuscript record in your account. Temporary processing files are deleted when your session expires, subject to the documented infrastructure and retention limitations."
              </p>

              {showPrivacyDetails && (
                <div className="pt-3 border-t border-border/80 space-y-2 text-[11px] text-secondary font-sans leading-relaxed">
                  <div>
                    <strong className="text-card-foreground">Where files live: </strong>
                    Files are stored solely in an ephemeral session directory (`/static/private_sessions/{'{session_id}'}/`).
                  </div>
                  <div>
                    <strong className="text-card-foreground">Zero Model Training: </strong>
                    Manuscripts evaluated in Private Mode are never used to train, fine-tune, or improve any internal or third-party AI models.
                  </div>
                  <div>
                    <strong className="text-card-foreground">How Deletion Works: </strong>
                    Upon expiration or clicking "Terminate Session", all temporary PDFs, extracted visual crops, tables, and generated reports are overwritten with zeroes and recursively purged from disk (`shutil.rmtree`).
                  </div>
                  <div>
                    <strong className="text-card-foreground">Infrastructure Limitations: </strong>
                    In accordance with academic transparency, we disclose that ephemeral system logs (excluding document contents) and standard memory cache flushes follow host OS recycling procedures.
                  </div>
                </div>
              )}
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleCreateSession}
                disabled={isCreating}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium py-3.5 rounded-academic shadow-sm transition-all disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>{isCreating ? 'Provisioning Isolated Cloud Session...' : 'Create Private Session'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Session Generated Link Card */
          <div className="academic-card p-8 bg-card border-primary/40 shadow-elevation space-y-6 animate-fadeIn">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#EBF7EE] text-[#1E6B35] flex items-center justify-center mx-auto border border-[#BCE8C7]">
                <Shield className="w-6 h-6" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-card-foreground">
                Your Private Session is Ready
              </h2>
              <p className="text-xs text-secondary max-w-md mx-auto font-sans leading-relaxed">
                An isolated, ephemeral cloud environment has been allocated. Access it through your unique, unguessable session URL below.
              </p>
            </div>

            {/* Session Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono p-4 bg-subtle rounded border border-border">
              <div>
                <span className="text-secondary text-[10px] uppercase block">Session ID:</span>
                <span className="font-bold text-primary">{createdSession.display_id}</span>
              </div>
              <div>
                <span className="text-secondary text-[10px] uppercase block">Lifetime:</span>
                <span className="font-semibold text-card-foreground">{createdSession.duration_minutes} Minutes</span>
              </div>
              <div>
                <span className="text-secondary text-[10px] uppercase block">Sandbox:</span>
                <span className="text-secondary">{createdSession.resource_allocation.isolation_container}</span>
              </div>
              <div>
                <span className="text-secondary text-[10px] uppercase block">Storage:</span>
                <span className="text-[#1E6B35] font-semibold">Zero Persistent</span>
              </div>
            </div>

            {/* Unique Session URL */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-card-foreground block">
                Single-Access Session URL:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={`${window.location.origin}${createdSession.session_url}`}
                  className="w-full p-3 text-xs font-mono bg-subtle border border-border rounded outline-none select-all text-primary font-medium"
                />
                <button
                  type="button"
                  onClick={copySessionUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-3 bg-card hover:bg-subtle text-card-foreground border border-border rounded text-xs font-mono shrink-0 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-[#1E6B35]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>
              <p className="text-[11px] text-secondary font-mono">
                🔒 Keep this link secure. Anyone with this link can access the active session until it expires.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => setCreatedSession(null)}
                className="text-xs font-mono text-secondary hover:text-card-foreground"
              >
                ← Configure Another Session
              </button>

              <button
                type="button"
                onClick={() => navigate(createdSession.session_url)}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-6 py-3 rounded-academic shadow-sm transition-all w-full sm:w-auto justify-center"
              >
                <span>Enter Private Workspace Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
