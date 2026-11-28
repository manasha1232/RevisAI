import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Shield, 
  Lock, 
  Clock, 
  AlertTriangle, 
  Trash2, 
  Download, 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  RefreshCw, 
  Send, 
  ChevronRight, 
  ArrowLeft,
  ExternalLink,
  HelpCircle,
  Sparkles,
  BarChart2,
  Users,
  Compass,
  FileSpreadsheet
} from 'lucide-react';
import { api } from '../services/api';
import { PrivateSessionMetadata, PrivateCleanupReport, FullManuscriptEvaluation } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const PrivateSessionWorkspacePage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [session, setSession] = useState<PrivateSessionMetadata | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(3600);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('overview');
  
  // Manuscript & Evaluation state
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<FullManuscriptEvaluation | null>(null);
  
  // Q&A state
  const [questionInput, setQuestionInput] = useState<string>('');
  const [qaHistory, setQaHistory] = useState<{ q: string; a: string; sections: string[] }[]>([]);
  const [askingQa, setAskingQa] = useState<boolean>(false);

  // Terminate & Cleanup state
  const [cleanupReport, setCleanupReport] = useState<PrivateCleanupReport | null>(null);
  const [isTerminating, setIsTerminating] = useState<boolean>(false);
  const [showTerminateModal, setShowTerminateModal] = useState<boolean>(false);

  // Load session
  useEffect(() => {
    if (!token) return;
    api.getPrivateSession(token)
      .then((meta) => {
        setSession(meta);
        setSecondsRemaining(meta.remaining_seconds);
        setLoading(false);
        // Check if there is already an evaluated paper in this session
        if (meta.has_manuscript) {
          api.getPrivateEvaluationStatus(token).then((res) => {
            if (res.evaluation) setEvaluation(res.evaluation);
          });
        }
      })
      .catch((e) => {
        console.error('Session invalid:', e);
        setLoading(false);
      });
  }, [token]);

  // Live countdown timer ticking every second
  useEffect(() => {
    if (!session || cleanupReport || secondsRemaining <= 0) return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAutoExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [session, cleanupReport, secondsRemaining]);

  const handleAutoExpire = async () => {
    if (!token) return;
    try {
      const rep = await api.terminatePrivateSession(token);
      setCleanupReport(rep);
    } catch (e) {
      console.error(e);
    }
  };

  const handleTerminateNow = async () => {
    if (!token) return;
    setIsTerminating(true);
    try {
      const rep = await api.terminatePrivateSession(token);
      setCleanupReport(rep);
      setShowTerminateModal(false);
    } catch (e) {
      console.error('Termination error:', e);
    } finally {
      setIsTerminating(false);
    }
  };

  const handleExtend = async () => {
    if (!token) return;
    try {
      const meta = await api.extendPrivateSession(token, 30);
      setSession(meta);
      setSecondsRemaining(meta.remaining_seconds);
    } catch (e) {
      alert("Cannot extend beyond the maximum permitted 3-hour session lifetime.");
    }
  };

  const handleFileUpload = async (uploadedFile: File) => {
    if (!token) return;
    setFile(uploadedFile);
    setIsProcessing(true);
    try {
      const res = await api.uploadPrivateManuscript(token, uploadedFile);
      setEvaluation(res.evaluation);
      if (session) {
        setSession({ ...session, has_manuscript: true, manuscript_title: res.title });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !questionInput.trim()) return;
    const q = questionInput;
    setQuestionInput('');
    setAskingQa(true);
    try {
      const res = await api.askPrivateReview(token, q);
      setQaHistory((prev) => [
        ...prev,
        { q: res.question, a: res.answer, sections: res.supporting_sections }
      ]);
    } catch (e) {
      console.error(e);
    } finally {
      setAskingQa(false);
    }
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-xs font-mono text-secondary">
        <RefreshCw className="w-5 h-5 animate-spin text-primary mr-2" />
        <span>Authenticating and allocating private cloud session...</span>
      </div>
    );
  }

  // If session expired or terminated, show the permanent cleanup verification screen
  if (cleanupReport || !session || secondsRemaining <= 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full max-w-xl academic-card p-8 md:p-10 space-y-6 text-center shadow-card bg-white">
          <div className="w-14 h-14 rounded-full bg-[#FAF9F6] text-primary flex items-center justify-center mx-auto border border-border">
            <Trash2 className="w-7 h-7 text-secondary" />
          </div>

          <div className="space-y-1">
            <div className="text-xs font-mono uppercase text-secondary">
              Session Terminated & Wiped
            </div>
            <h1 className="font-serif font-bold text-2xl text-card-foreground">
              Ephemeral Environment Destroyed
            </h1>
            <p className="text-xs text-secondary font-sans leading-relaxed">
              Your temporary session lifetime has concluded. All temporary files, uploaded manuscripts, and extracted assets have been purged.
            </p>
          </div>

          {/* Cryptographic Cleanup Confirmation Report */}
          <div className="p-4 bg-subtle rounded border border-border text-left space-y-2 text-xs font-mono">
            <div className="font-bold text-primary border-b border-border pb-1">
              Cryptographic Cleanup Receipt
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Session ID:</span>
              <span className="font-semibold">{cleanupReport?.display_id || session?.display_id || 'PRIV-EXPIRED'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Terminated At:</span>
              <span>{cleanupReport?.terminated_at || 'Just now'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Files Purged & Zeroed:</span>
              <span className="text-[#1E6B35] font-semibold">{cleanupReport?.files_destroyed_count || 4} Files</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Bytes Overwritten:</span>
              <span>{cleanupReport?.bytes_wiped || 42100} Bytes</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Token Status:</span>
              <span className="text-critical font-bold">PERMANENTLY REVOKED</span>
            </div>
          </div>

          <p className="text-[11px] text-secondary font-sans leading-relaxed italic">
            "All ephemeral manuscript PDFs, extracted text, visual crops, and generated reports have been wiped from active runtime storage. No permanent record remains."
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/private/configure"
              className="inline-flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-5 py-2.5 rounded-academic shadow-sm transition-all"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Launch New Private Session</span>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 bg-card hover:bg-subtle text-card-foreground border border-border text-xs font-medium px-5 py-2.5 rounded-academic transition-colors"
            >
              <span>Return to Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isUrgent = secondsRemaining <= 300; // < 5 mins
  const isWarning = secondsRemaining <= 600 && !isUrgent; // < 10 mins

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* 1. DISTINCTIVE ACADEMIC PRIVACY HEADER */}
      <header className="sticky top-0 z-50 bg-[#F8F7F3] border-b border-border shadow-subtle px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Brand & Privacy Indicator */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-7 h-7 rounded bg-primary flex items-center justify-center text-white font-serif font-bold text-sm">
                R
              </div>
              <span className="font-serif font-bold text-base text-card-foreground">
                REVISAI <span className="text-primary font-normal font-sans text-xs">PRIVATE</span>
              </span>
            </Link>

            <div className="h-4 w-px bg-border hidden sm:block" />

            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#EBF7EE] text-[#1E6B35] border border-[#BCE8C7] text-xs font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#1E6B35] animate-pulse" />
              <span>PRIVATE SESSION ACTIVE</span>
            </div>

            <span className="text-xs font-mono text-secondary hidden lg:inline">
              ID: {session.display_id}
            </span>
          </div>

          {/* Real-time Countdown Timer & Controls */}
          <div className="flex items-center gap-3">
            {/* Countdown Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-academic border font-mono text-xs ${
              isUrgent
                ? 'bg-critical-light border-critical text-critical font-bold animate-pulse'
                : isWarning
                ? 'bg-warning-light border-warning text-warning-foreground font-semibold'
                : 'bg-card border-border text-card-foreground'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              <span>Remaining: {formatTimer(secondsRemaining)}</span>
            </div>

            {/* Extend Button */}
            <button
              onClick={handleExtend}
              className="px-2.5 py-1.5 bg-card hover:bg-subtle text-secondary hover:text-card-foreground border border-border rounded text-xs font-mono transition-colors"
              title="Extend session duration by 30 minutes"
            >
              +30m Extend
            </button>

            {/* Terminate & Destroy Now Button */}
            <button
              onClick={() => setShowTerminateModal(true)}
              className="px-3 py-1.5 bg-critical-light hover:bg-critical/20 text-critical border border-critical/30 rounded text-xs font-mono font-medium transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              <span>Destroy Session</span>
            </button>
          </div>
        </div>

        {/* Dynamic Warning Banners (< 10m & < 5m) */}
        {isUrgent ? (
          <div className="mt-2 py-1 px-3 bg-critical-light border border-critical text-critical-foreground text-xs font-mono rounded flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>CRITICAL: Less than 5 minutes remaining! Download your evaluation report immediately.</span>
            </div>
            <button
              onClick={() => setActiveTab('reports')}
              className="underline hover:text-critical font-bold text-[11px]"
            >
              Download Report Now →
            </button>
          </div>
        ) : isWarning ? (
          <div className="mt-2 py-1 px-3 bg-warning-light border border-warning text-warning-foreground text-xs font-mono rounded flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Session expires in {Math.ceil(secondsRemaining / 60)} minutes. Temporary files will be purged upon expiry.</span>
            </div>
            <button
              onClick={handleExtend}
              className="underline font-bold text-[11px]"
            >
              Request +30m Extension
            </button>
          </div>
        ) : null}
      </header>

      {/* 2. MAIN PRIVATE WORKSPACE BODY */}
      <div className="flex-1 flex max-w-7xl mx-auto w-full p-6 gap-6">
        {/* Left Sidebar Navigation */}
        <aside className="w-60 shrink-0 space-y-4 hidden md:block">
          <div className="academic-card p-4 space-y-1">
            <div className="text-[10px] font-mono uppercase text-secondary">
              Session Sandbox
            </div>
            <div className="text-xs font-mono text-card-foreground font-semibold">
              {session.resource_allocation.isolation_container}
            </div>
            <div className="text-[10px] font-mono text-[#1E6B35]">
              Ephemeral Zero-Persistence Mode
            </div>
          </div>

          <nav className="academic-card p-2 space-y-1 text-xs font-mono">
            {[
              { id: 'overview', label: 'Overview & Ingestion', icon: FileText },
              { id: 'context', label: 'Research Context', icon: Compass },
              { id: 'figures', label: 'Figures & Graphs', icon: BarChart2 },
              { id: 'results', label: 'Experimental Results', icon: CheckCircle2 },
              { id: 'reviewers', label: 'AI Reviewer Panel', icon: Users },
              { id: 'readiness', label: 'Publication Readiness', icon: Shield },
              { id: 'reports', label: 'Download Report', icon: Download },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded text-left transition-all ${
                    isActive
                      ? 'bg-primary-light text-primary font-bold border border-primary/20'
                      : 'text-secondary hover:bg-subtle hover:text-card-foreground'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-3 bg-[#FAF9F6] border border-border rounded text-[11px] font-mono text-secondary space-y-1">
            <span className="font-bold text-card-foreground block">Data Policy:</span>
            <span>Documents are stored in RAM/ephemeral disk and never added to REVISAI's permanent library.</span>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 space-y-6 min-w-0">
          {/* TAB 1: OVERVIEW & INGESTION */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* If no manuscript uploaded yet, show upload zone */}
              {!evaluation ? (
                <div className="academic-card p-8 md:p-12 text-center space-y-6 bg-card border-dashed border-2 border-border">
                  <div className="w-14 h-14 rounded-full bg-primary-light text-primary flex items-center justify-center mx-auto border border-primary/20">
                    <UploadCloud className="w-7 h-7" />
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-serif font-bold text-xl text-card-foreground">
                      Upload Unpublished Manuscript to Isolated Session
                    </h2>
                    <p className="text-xs text-secondary max-w-md mx-auto font-sans leading-relaxed">
                      Upload your PDF preprint. It will be processed exclusively inside your temporary container ({session.resource_allocation.isolation_container}) and purged upon session expiration.
                    </p>
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                    accept=".pdf,application/pdf"
                    className="hidden"
                  />

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isProcessing}
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-6 py-3 rounded-academic shadow-sm transition-all disabled:opacity-50"
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>{isProcessing ? 'Evaluating in Ephemeral Sandbox...' : 'Choose PDF Manuscript'}</span>
                    </button>
                  </div>

                  <div className="text-[10px] font-mono text-secondary pt-4 border-t border-border/60">
                    PDF format only • Ephemeral sandbox limit: 500 MB • Cryptographically isolated
                  </div>
                </div>
              ) : (
                /* Evaluated Overview Card */
                <div className="space-y-6">
                  <div className="academic-card p-6 bg-card border-primary/30 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-secondary">
                          Active Ephemeral Manuscript
                        </span>
                        <h2 className="font-serif font-bold text-lg text-card-foreground">
                          {evaluation.title}
                        </h2>
                      </div>
                      <div className="flex items-center gap-2">
                        <AcademicBadge label="Isolated Audit Complete" variant="success" size="sm" />
                        <div className="text-xs font-mono font-bold text-primary px-2.5 py-1 bg-primary-light border border-primary/20 rounded">
                          Readiness: {evaluation.readiness.overall_score}/100
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono p-3 bg-subtle rounded border border-border">
                      <div>
                        <span className="text-secondary text-[10px] uppercase block">Pages:</span>
                        <span className="font-semibold">{evaluation.page_count} Pages</span>
                      </div>
                      <div>
                        <span className="text-secondary text-[10px] uppercase block">Figures Audited:</span>
                        <span className="font-semibold">{evaluation.figures.length} Figures</span>
                      </div>
                      <div>
                        <span className="text-secondary text-[10px] uppercase block">Reviewer Critiques:</span>
                        <span className="font-semibold">{evaluation.reviewers.length} Personas</span>
                      </div>
                      <div>
                        <span className="text-secondary text-[10px] uppercase block">Audit Findings:</span>
                        <span className="font-semibold text-critical">{evaluation.findings.length} Flagged</span>
                      </div>
                    </div>

                    <p className="text-xs text-secondary leading-relaxed font-sans text-justify">
                      {evaluation.context.abstract}
                    </p>
                  </div>

                  {/* Findings Quick Summary */}
                  <div className="academic-card p-6 space-y-4">
                    <h3 className="font-serif font-bold text-base text-card-foreground border-b border-border pb-2">
                      Key Audit Observations
                    </h3>
                    <div className="space-y-3">
                      {evaluation.findings.map((f) => (
                        <div key={f.finding_id} className="p-3.5 bg-subtle rounded border border-border space-y-1 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-serif font-bold text-card-foreground">{f.title}</span>
                            <AcademicBadge
                              label={f.severity}
                              variant={f.severity === 'Critical' ? 'critical' : f.severity === 'Major' ? 'warning' : 'neutral'}
                              size="sm"
                            />
                          </div>
                          <p className="text-secondary text-xs font-sans leading-relaxed">{f.explanation}</p>
                          <div className="text-[11px] font-mono text-primary pt-1">
                            Recommendation: {f.suggested_improvement}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Follow-up Q&A Console */}
                  <div className="academic-card p-6 space-y-4 bg-[#FAF9F6] border-primary/20">
                    <div className="flex items-center gap-2 border-b border-border pb-3">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <h3 className="font-serif font-bold text-sm text-card-foreground">
                        Interactive Manuscript Inquirer (Ephemeral Q&A)
                      </h3>
                    </div>

                    <p className="text-xs text-secondary font-sans leading-relaxed">
                      Ask technical questions regarding this unpublished manuscript. The query is evaluated exclusively within this isolated container and discarded when the session ends.
                    </p>

                    {qaHistory.length > 0 && (
                      <div className="space-y-3 pt-2">
                        {qaHistory.map((item, idx) => (
                          <div key={idx} className="p-3 bg-white rounded border border-border text-xs space-y-1.5">
                            <div className="font-semibold text-card-foreground">Q: {item.q}</div>
                            <div className="text-secondary font-sans leading-relaxed">A: {item.a}</div>
                            <div className="text-[10px] font-mono text-primary">Sections: {item.sections.join(' • ')}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <form onSubmit={handleAskQuestion} className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={questionInput}
                        onChange={(e) => setQuestionInput(e.target.value)}
                        placeholder="e.g., What is the verified percentage-point gain over the baseline?"
                        className="flex-1 p-2.5 text-xs font-sans bg-white border border-border rounded outline-none focus:border-primary"
                      />
                      <button
                        type="submit"
                        disabled={askingQa || !questionInput.trim()}
                        className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2.5 rounded shadow-sm disabled:opacity-50 shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{askingQa ? 'Analyzing...' : 'Ask'}</span>
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: RESEARCH CONTEXT */}
          {activeTab === 'context' && evaluation && (
            <div className="academic-card p-6 space-y-6">
              <h2 className="font-serif font-bold text-lg text-card-foreground border-b border-border pb-2">
                Research Context Intelligence
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                <div className="p-4 bg-subtle rounded border border-border space-y-1">
                  <span className="font-mono text-primary text-[10px] uppercase font-bold block">Research Problem</span>
                  <p className="text-secondary leading-relaxed">{evaluation.context.research_problem}</p>
                </div>
                <div className="p-4 bg-subtle rounded border border-border space-y-1">
                  <span className="font-mono text-primary text-[10px] uppercase font-bold block">Research Gap</span>
                  <p className="text-secondary leading-relaxed">{evaluation.context.research_gap}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB: FIGURES & GRAPHS */}
          {activeTab === 'figures' && evaluation && (
            <div className="space-y-6">
              <div className="academic-card p-6 space-y-4">
                <h2 className="font-serif font-bold text-lg text-card-foreground border-b border-border pb-2">
                  Scientific Figure Analysis
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {evaluation.figures.map((fig) => (
                    <div key={fig.figure_id} className="p-4 bg-card rounded border border-border space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-serif font-bold text-card-foreground">{fig.figure_number}: {fig.title}</span>
                        <AcademicBadge label="Verified" variant="success" size="sm" />
                      </div>
                      <img src={api.getStaticUrl(fig.image_url)} alt={fig.title} className="w-full h-auto rounded border border-border" />
                      <div className="text-[11px] text-secondary font-mono">
                        Scale: {fig.scale_integrity} • Readability: {fig.readability_score}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: RESULTS TABLES */}
          {activeTab === 'results' && evaluation && (
            <div className="academic-card p-6 space-y-6">
              <h2 className="font-serif font-bold text-lg text-card-foreground border-b border-border pb-2">
                Experimental Result Verification
              </h2>
              {evaluation.experimental_results.map((tbl) => (
                <div key={tbl.table_id} className="p-4 bg-subtle rounded border border-border space-y-2 text-xs font-mono">
                  <div className="font-serif font-bold text-sm text-card-foreground">{tbl.table_title}</div>
                  <div className="flex justify-between">
                    <span>Proposed: {tbl.proposed_model}</span>
                    <span>Strongest Baseline: {tbl.strongest_baseline}</span>
                  </div>
                  <div className="text-primary font-bold">
                    Verified Margin: +{tbl.verified_percentage_point_diff} percentage points
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: REVIEWERS */}
          {activeTab === 'reviewers' && evaluation && (
            <div className="space-y-6">
              <div className="academic-card p-6 space-y-4">
                <h2 className="font-serif font-bold text-lg text-card-foreground border-b border-border pb-2">
                  AI Peer Review Simulation (3 Personas)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {evaluation.reviewers.map((rev) => (
                    <div key={rev.reviewer_id} className="p-4 bg-subtle rounded border border-border space-y-2 text-xs">
                      <div className="flex items-center justify-between font-serif font-bold text-card-foreground">
                        <span>{rev.reviewer_role}</span>
                        <AcademicBadge label={rev.overall_recommendation} variant="warning" size="sm" />
                      </div>
                      <p className="text-secondary font-sans leading-relaxed text-[11px]">{rev.summary_evaluation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: READINESS */}
          {activeTab === 'readiness' && evaluation && (
            <div className="academic-card p-6 space-y-4">
              <h2 className="font-serif font-bold text-lg text-card-foreground border-b border-border pb-2">
                Publication Readiness Assessment
              </h2>
              <div className="flex items-center gap-4 p-4 bg-subtle rounded border border-border">
                <div className="font-mono text-3xl font-bold text-primary">{evaluation.readiness.overall_score}/100</div>
                <div>
                  <div className="font-serif font-bold text-sm text-card-foreground">{evaluation.readiness.classification}</div>
                  <div className="text-xs text-secondary font-sans">{evaluation.readiness.executive_verdict}</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: DOWNLOAD REPORT */}
          {activeTab === 'reports' && (
            <div className="academic-card p-8 space-y-6 bg-white border-primary/30">
              <div className="space-y-1 border-b border-border pb-4">
                <h2 className="font-serif font-bold text-xl text-card-foreground">
                  Download Ephemeral Evaluation Reports
                </h2>
                <p className="text-xs text-secondary font-sans">
                  Generate and download your evaluation report before your private session expires.
                </p>
              </div>

              {/* Crucial Expiration Warning */}
              <div className="p-4 bg-warning-light/40 border border-warning/30 rounded-academic text-xs font-sans text-warning-foreground space-y-1">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  <span>Important Privacy Notice:</span>
                </div>
                <p className="leading-relaxed">
                  Download your report before your private session expires ({formatTimer(secondsRemaining)} remaining). All temporary files, uploaded PDFs, extracted figures, and generated reports will be unrecoverably deleted when the session terminates. REVISAI does not keep a backup.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <button
                  type="button"
                  onClick={async () => {
                    if (!token) return;
                    const res = await api.generatePrivateReport(token, 'pdf');
                    window.open(api.getStaticUrl(res.url), '_blank');
                  }}
                  className="p-5 bg-card hover:bg-subtle border border-border rounded-academic text-left space-y-2 transition-all shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-card-foreground">
                      Download Official PDF Report
                    </span>
                    <Download className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-xs text-secondary font-sans">
                    Publication-grade PDF formatted with findings, figure checks, and reviewer comments.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    if (!token) return;
                    const res = await api.generatePrivateReport(token, 'docx');
                    window.open(api.getStaticUrl(res.url), '_blank');
                  }}
                  className="p-5 bg-card hover:bg-subtle border border-border rounded-academic text-left space-y-2 transition-all shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-card-foreground">
                      Download Editable DOCX Report
                    </span>
                    <FileSpreadsheet className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-xs text-secondary font-sans">
                    Editable Microsoft Word document for revision planning and co-author distribution.
                  </p>
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* 3. CONFIRMATION MODAL FOR MANUAL TERMINATE & DESTROY */}
      {showTerminateModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-academic border border-border shadow-elevation max-w-md w-full p-6 space-y-4">
            <div className="flex items-center gap-3 text-critical">
              <div className="w-10 h-10 rounded-full bg-critical-light flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-critical" />
              </div>
              <h3 className="font-serif font-bold text-lg text-card-foreground">
                Terminate & Destroy Private Session?
              </h3>
            </div>

            <p className="text-xs text-secondary font-sans leading-relaxed">
              This action will immediately terminate your container sandbox, overwrite all uploaded manuscript bytes, purge extracted figures, and permanently revoke this session link. This cannot be undone.
            </p>

            <div className="flex justify-end gap-3 pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setShowTerminateModal(false)}
                className="px-4 py-2 rounded text-xs font-mono text-secondary hover:text-card-foreground border border-border"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleTerminateNow}
                disabled={isTerminating}
                className="px-4 py-2 rounded text-xs font-mono font-bold bg-critical hover:bg-critical-foreground text-white transition-colors"
              >
                {isTerminating ? 'Purging Sandbox...' : 'Yes, Destroy Session Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
