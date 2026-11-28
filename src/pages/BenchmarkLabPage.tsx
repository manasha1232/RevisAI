import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Cpu, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Sliders, 
  Database, 
  Eye, 
  Target, 
  Layers, 
  Clock,
  ExternalLink,
  Info
} from 'lucide-react';
import { api } from '../services/api';
import { BenchmarkTask, ModelEvaluationResult, BenchmarkQuestion } from '../services/types';
import { AcademicBadge } from '../components/ui/AcademicBadge';

export const BenchmarkLabPage: React.FC = () => {
  const [selectedDataset, setSelectedDataset] = useState<string>('model_accuracy');
  const [selectedDefect, setSelectedDefect] = useState<string>('misleading_y_scale');
  const [seed, setSeed] = useState<number>(42);
  const [task, setTask] = useState<BenchmarkTask | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [evaluating, setEvaluating] = useState<boolean>(false);
  const [selectedModels, setSelectedModels] = useState<string[]>([
    'RevisAI Scientific Vision Baseline',
    'Gemini 1.5 Flash'
  ]);
  const [activeTab, setActiveTab] = useState<'questions' | 'models' | 'dataset'>('questions');

  const defectOptions = [
    { id: 'correct', label: 'Pristine (Correct)', desc: 'Standard publication quality; all units and labels verified.' },
    { id: 'misleading_y_scale', label: 'Misleading Y-Axis Scale', desc: 'Truncated scale [91%-96%] exaggerating small differences.' },
    { id: 'incorrect_legend', label: 'Inverted/Swapped Legend', desc: 'Legend swaps proposed model and weakest baseline.' },
    { id: 'missing_axis_labels', label: 'Missing Axis Labels', desc: 'X and Y axis labels completely omitted.' },
    { id: 'missing_units', label: 'Missing Scientific Units', desc: 'Labels omit physical or percentage units (e.g., % or ms).' },
    { id: 'inconsistent_plotted_values', label: 'Numerical Inconsistency', desc: 'Plotted points contradict reported dataset values.' },
    { id: 'overlapping_curves', label: 'Overlapping Curves', desc: 'Monochrome clustering preventing visual disentanglement.' },
    { id: 'poor_visual_readability', label: 'Poor Readability', desc: 'Microscopic 4pt font and dense distracting gridlines.' },
  ];

  const handleGenerate = async (dType = selectedDataset, defType = selectedDefect, s = seed) => {
    setLoading(true);
    try {
      const generated = await api.generateBenchmarkTask(dType, defType, s);
      setTask(generated);
    } catch (e) {
      console.error('Failed to generate benchmark task:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleRunEvaluation = async () => {
    if (!task) return;
    setEvaluating(true);
    try {
      const evalResults = await api.evaluateModels(task.task_id, selectedModels);
      setTask({
        ...task,
        model_evaluations: evalResults
      });
      setActiveTab('models');
    } catch (e) {
      console.error('Model evaluation error:', e);
    } finally {
      setEvaluating(false);
    }
  };

  useEffect(() => {
    handleGenerate();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Track 02 Header Banner */}
      <div className="p-6 academic-card bg-[#FAF9F6] border-primary/30 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-primary text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                TRACK 02
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                Visual Task Factory & Multimodal Evaluation Engine
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-card-foreground">
              Synthetic Scientific Figure Factory
            </h1>
            <p className="text-xs md:text-sm text-secondary max-w-3xl leading-relaxed">
              Programmatically generates controlled synthetic scientific datasets, renders visual graphs with controlled variations, formulates visual reasoning challenges, and calculates deterministic ground-truth answers without LLM hallucination.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleGenerate()}
              disabled={loading}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2.5 rounded-academic shadow-sm transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Generate New Synthetic Task</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Workstation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Generation Controls & Visual Variations (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Step 1 & 2: Dataset & Defect Controls */}
          <div className="academic-card p-5 space-y-5">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-primary" />
                <h3 className="font-serif font-bold text-sm text-card-foreground">
                  1. Synthetic Dataset Generator
                </h3>
              </div>
              <span className="text-[10px] font-mono text-secondary">NumPy / Pandas Engine</span>
            </div>

            {/* Dataset Type Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-card-foreground block">
                Scientific Domain Dataset:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'model_accuracy', label: 'Convergence (50 Epochs)' },
                  { id: 'training_loss', label: 'Loss & Overfitting' },
                  { id: 'ablation_study', label: 'Ablation Bar Study' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedDataset(item.id);
                      handleGenerate(item.id, selectedDefect, seed);
                    }}
                    className={`p-2 rounded text-left text-[11px] font-medium border transition-all ${
                      selectedDataset === item.id
                        ? 'bg-primary-light border-primary text-primary font-semibold'
                        : 'bg-card border-border text-secondary hover:bg-subtle'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Random Seed Config */}
            <div className="flex items-center justify-between pt-2 border-t border-border/50 text-xs font-mono">
              <span className="text-secondary">Random Seed (Reproducibility):</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={seed}
                  onChange={(e) => setSeed(Number(e.target.value))}
                  className="w-16 px-2 py-1 text-right bg-subtle border border-border rounded text-xs font-mono"
                />
                <button
                  onClick={() => {
                    const newSeed = Math.floor(Math.random() * 900) + 10;
                    setSeed(newSeed);
                    handleGenerate(selectedDataset, selectedDefect, newSeed);
                  }}
                  className="p-1 hover:text-primary text-secondary"
                  title="Randomize Seed"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Controlled Visual Variations Engine */}
          <div className="academic-card p-5 space-y-4">
            <div className="border-b border-border pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-primary" />
                <h3 className="font-serif font-bold text-sm text-card-foreground">
                  2. Controlled Visual Variation Engine
                </h3>
              </div>
              <span className="text-[10px] font-mono text-secondary">8 Defect Classes</span>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {defectOptions.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => {
                    setSelectedDefect(opt.id);
                    handleGenerate(selectedDataset, opt.id, seed);
                  }}
                  className={`p-3 rounded-academic border cursor-pointer transition-all ${
                    selectedDefect === opt.id
                      ? 'bg-primary-light/50 border-primary shadow-sm'
                      : 'bg-card border-border hover:bg-subtle/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-xs text-card-foreground">
                      {opt.label}
                    </span>
                    {opt.id === 'correct' ? (
                      <AcademicBadge label="Pristine" variant="success" size="sm" />
                    ) : (
                      <AcademicBadge label="Defect" variant="warning" size="sm" />
                    )}
                  </div>
                  <p className="text-[11px] text-secondary leading-tight">
                    {opt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Preview, Ground Truth & Evaluation (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Scientific Figure Preview */}
          <div className="academic-card p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <div className="text-[10px] font-mono uppercase text-secondary">
                  Matplotlib 220 DPI Publication Render
                </div>
                <h3 className="font-serif font-bold text-sm text-card-foreground">
                  {task?.title || 'Synthetic Scientific Figure'}
                </h3>
              </div>

              {task?.defect_metadata && (
                <div className="flex items-center gap-2">
                  <AcademicBadge
                    label={task.defect_applied.replace(/_/g, ' ')}
                    variant={task.defect_applied === 'correct' ? 'success' : 'critical'}
                    size="sm"
                  />
                </div>
              )}
            </div>

            {/* Image viewport */}
            <div className="bg-subtle rounded-academic border border-border p-3 flex justify-center items-center min-h-[300px]">
              {loading ? (
                <div className="flex flex-col items-center gap-2 text-secondary py-12">
                  <RefreshCw className="w-6 h-6 animate-spin text-primary" />
                  <span className="text-xs font-mono">Rendering high-resolution plot...</span>
                </div>
              ) : task?.figure_url ? (
                <div className="w-full space-y-2">
                  <img
                    src={api.getStaticUrl(task.figure_url)}
                    alt={task.title}
                    className="w-full h-auto rounded border border-border shadow-subtle"
                  />
                  <div className="p-3 bg-card border border-border rounded text-xs font-mono text-secondary">
                    <span className="font-bold text-card-foreground">Defect Metadata: </span>
                    {task.defect_metadata?.description}
                  </div>
                </div>
              ) : (
                <div className="text-xs text-secondary font-mono">No figure generated.</div>
              )}
            </div>
          </div>

          {/* Interactive Inspection Tabs */}
          <div className="academic-card overflow-hidden">
            <div className="bg-subtle border-b border-border flex items-center justify-between px-4 text-xs font-mono">
              <div className="flex">
                <button
                  onClick={() => setActiveTab('questions')}
                  className={`py-3 px-4 border-b-2 font-medium transition-all ${
                    activeTab === 'questions'
                      ? 'border-primary text-primary font-bold bg-card'
                      : 'border-transparent text-secondary hover:text-card-foreground'
                  }`}
                >
                  Ground-Truth Q&A Engine ({task?.questions?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('models')}
                  className={`py-3 px-4 border-b-2 font-medium transition-all ${
                    activeTab === 'models'
                      ? 'border-primary text-primary font-bold bg-card'
                      : 'border-transparent text-secondary hover:text-card-foreground'
                  }`}
                >
                  Multimodal Model Benchmarking ({task?.model_evaluations?.length || 0})
                </button>
              </div>

              {activeTab === 'models' && (
                <button
                  onClick={handleRunEvaluation}
                  disabled={evaluating}
                  className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-[11px] font-medium px-3 py-1.5 rounded shadow-sm disabled:opacity-50"
                >
                  <Play className="w-3 h-3" />
                  <span>{evaluating ? 'Evaluating...' : 'Run Benchmark'}</span>
                </button>
              )}
            </div>

            <div className="p-5">
              {/* Tab 1: Questions & Programmatic Answers */}
              {activeTab === 'questions' && (
                <div className="space-y-4">
                  <div className="p-3 bg-[#EBF4F3] border border-primary/20 rounded text-xs text-secondary leading-relaxed flex items-start gap-2">
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-primary font-semibold">Deterministic Answer Engine: </strong>
                      Every question's reference answer is calculated directly from the underlying NumPy/Pandas array and injected defect parameters. Answers are 100% mathematically verifiable and never hallucinated.
                    </span>
                  </div>

                  <div className="space-y-3">
                    {task?.questions.map((q, idx) => (
                      <div key={q.question_id} className="p-4 rounded-academic border border-border bg-card space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-primary font-bold">
                            Question #{idx + 1} • {q.question_type.replace(/_/g, ' ').toUpperCase()}
                          </span>
                          <span className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                            q.difficulty === 'Easy' ? 'bg-[#EBF7EE] text-[#1E6B35] border-[#BCE8C7]' :
                            q.difficulty === 'Medium' ? 'bg-warning-light text-warning-foreground border-warning/30' :
                            'bg-critical-light text-critical-foreground border-critical/30'
                          }`}>
                            {q.difficulty}
                          </span>
                        </div>

                        <p className="text-xs font-semibold text-card-foreground">
                          {q.question_text}
                        </p>

                        <div className="p-2.5 bg-subtle rounded border border-border/80 text-xs">
                          <div className="text-[10px] font-mono text-secondary uppercase mb-0.5">
                            Programmatic Ground Truth Answer:
                          </div>
                          <div className="text-card-foreground font-medium">
                            {q.ground_truth_answer}
                          </div>
                          <div className="text-[10px] font-mono text-primary mt-1">
                            Verification Logic: {q.verification_logic}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        setActiveTab('models');
                        handleRunEvaluation();
                      }}
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-4 py-2 rounded-academic shadow-sm transition-all"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Benchmark Multimodal Models Against These Questions</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 2: Multimodal Model Evaluation Table & Comparative Metrics */}
              {activeTab === 'models' && (
                <div className="space-y-6">
                  {/* Model Selection Bar */}
                  <div className="p-3 bg-subtle rounded border border-border flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-secondary">Target Models:</span>
                      {['RevisAI Scientific Vision Baseline', 'Gemini 1.5 Flash', 'GPT-4o Vision'].map((m) => (
                        <label key={m} className="flex items-center gap-1.5 cursor-pointer font-medium">
                          <input
                            type="checkbox"
                            checked={selectedModels.includes(m)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedModels([...selectedModels, m]);
                              else setSelectedModels(selectedModels.filter((item) => item !== m));
                            }}
                            className="rounded border-border text-primary focus:ring-primary"
                          />
                          <span>{m}</span>
                        </label>
                      ))}
                    </div>

                    <button
                      onClick={handleRunEvaluation}
                      disabled={evaluating || selectedModels.length === 0}
                      className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-medium px-3 py-1.5 rounded-academic shadow-sm disabled:opacity-50"
                    >
                      <Play className="w-3 h-3" />
                      <span>{evaluating ? 'Running Live Evaluation...' : 'Re-Run Evaluation'}</span>
                    </button>
                  </div>

                  {/* Benchmark Performance Comparison Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-border">
                      <thead className="bg-subtle text-secondary font-mono uppercase text-[11px] border-b border-border">
                        <tr>
                          <th className="p-3">Model Architecture</th>
                          <th className="p-3">Overall Accuracy</th>
                          <th className="p-3">Numerical Tol (±0.5)</th>
                          <th className="p-3">Defect Detection</th>
                          <th className="p-3">Inference Latency</th>
                          <th className="p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {task?.model_evaluations?.map((res) => (
                          <tr key={res.model_name} className="hover:bg-subtle/50 font-mono">
                            <td className="p-3 font-semibold text-card-foreground">
                              {res.model_name}
                            </td>
                            <td className="p-3">
                              {res.status === 'evaluated' ? (
                                <span className="font-bold text-primary">
                                  {res.overall_accuracy}%
                                </span>
                              ) : (
                                <span className="text-secondary">—</span>
                              )}
                            </td>
                            <td className="p-3">
                              {res.status === 'evaluated' ? (
                                <span>{res.numerical_accuracy}%</span>
                              ) : (
                                <span className="text-secondary">—</span>
                              )}
                            </td>
                            <td className="p-3">
                              {res.status === 'evaluated' ? (
                                <span>{res.defect_detection_accuracy}%</span>
                              ) : (
                                <span className="text-secondary">—</span>
                              )}
                            </td>
                            <td className="p-3 text-secondary">
                              {res.status === 'evaluated' ? `${res.latency_ms} ms` : '—'}
                            </td>
                            <td className="p-3">
                              {res.status === 'evaluated' ? (
                                <AcademicBadge label="Evaluated" variant="success" size="sm" />
                              ) : (
                                <AcademicBadge label="API Key Required" variant="warning" size="sm" />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Failure Pattern & Error Analysis */}
                  <div className="p-4 rounded-academic bg-card border border-border space-y-2">
                    <h4 className="font-serif font-bold text-xs text-card-foreground">
                      Empirical Error Analysis & Common Model Failure Modes
                    </h4>
                    <ul className="text-xs text-secondary space-y-1 list-disc pl-4 leading-relaxed font-sans">
                      <li>
                        <strong>Scale Hallucination:</strong> Generalist vision models frequently interpret visual height directly, missing truncated non-zero Y-axes (e.g. interval [91%, 96%]).
                      </li>
                      <li>
                        <strong>Inverted Legend Vulnerability:</strong> Models rely on legend text over actual curve trajectories, missing swapped legend labeling.
                      </li>
                      <li>
                        <strong>Unit Omission Silence:</strong> Models rarely proactively flag missing percentage or time units unless explicitly asked.
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
