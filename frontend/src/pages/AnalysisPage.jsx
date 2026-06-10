import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { useLang } from '../context/LangContext';
import { API_BASE } from '../config';
import {
  Upload, FileText, CheckCircle2, AlertCircle, Loader2,
  ArrowLeft, BarChart3, Zap, Wand2,
  User, Trash2, X, PlusCircle, Lightbulb, Download, Target,
  Sparkles, TrendingUp, Search, TrendingUp as TrendUp, TrendingDown,
  Briefcase, Users, Globe, Search as SearchIcon, LayoutDashboard
} from 'lucide-react';

const OBJECTIVES = [
  { key: 'general',     icon: LayoutDashboard, color: 'from-slate-500 to-slate-600' },
  { key: 'get_a_job',   icon: Briefcase,       color: 'from-blue-500 to-blue-600' },
  { key: 'attract_clients', icon: Users,       color: 'from-emerald-500 to-emerald-600' },
  { key: 'grow_network',    icon: Globe,       color: 'from-violet-500 to-violet-600' },
  { key: 'optimize_seo',    icon: SearchIcon,  color: 'from-amber-500 to-amber-600' },
];

const Skeleton = ({ className }) => (
  <div className={`animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 ${className}`} />
);

const ResultSkeleton = () => (
  <div className="space-y-8">
    <div className="zoho-card-accent p-8 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center gap-8">
        <Skeleton className="w-[110px] h-[110px] !rounded-full" />
        <div className="space-y-3">
          <Skeleton className="w-48 h-6" />
          <Skeleton className="w-32 h-4" />
        </div>
      </div>
      <Skeleton className="w-36 h-10" />
    </div>
    <div className="space-y-4">
      <Skeleton className="w-40 h-5" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1,2,3,4].map(i => <Skeleton key={i} className="h-28" />)}
      </div>
    </div>
    <div className="zoho-card-accent zoho-overlay-shine overflow-hidden">
      <div className="flex p-4 gap-4 border-b border-slate-100 dark:border-slate-700">
        <Skeleton className="w-28 h-8" />
        <Skeleton className="w-28 h-8" />
        <div className="ml-auto"><Skeleton className="w-28 h-8" /></div>
      </div>
      <div className="p-8 space-y-4">
        <Skeleton className="w-3/4 h-6" />
        <Skeleton className="w-full h-4" />
        <Skeleton className="w-full h-4" />
        <Skeleton className="w-2/3 h-4" />
        <Skeleton className="w-1/2 h-4 mt-6" />
        <Skeleton className="w-full h-4" />
        <Skeleton className="w-5/6 h-4" />
      </div>
    </div>
  </div>
);

const CircularScore = ({ score, size = 110 }) => {
  const radius = (size - 12) / 2;
  const circ   = 2 * Math.PI * radius;
  const offset = circ - (circ * Math.min(score, 100)) / 100;
  const color  = score >= 70 ? '#10B981' : score >= 45 ? '#F59E0B' : '#EF4444';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} className="fill-none stroke-slate-100 dark:stroke-slate-700" strokeWidth="8" />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          className="fill-none transition-all duration-1000"
          strokeWidth="8" strokeLinecap="round"
          stroke={color}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute text-2xl font-bold text-slate-900 dark:text-white">{Math.round(score)}</span>
    </div>
  );
};

const SectionCard = ({ name, score, onClick }) => {
  const tier  = score >= 70 ? 'high' : score >= 45 ? 'mid' : 'low';
  const barColor = tier === 'high' ? '#10B981' : tier === 'mid' ? '#F59E0B' : '#EF4444';

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      className="zoho-card group p-5 text-left w-full"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors leading-tight pr-4">
          {name}
        </span>
        <PlusCircle size={16} className="text-primary dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
      </div>
      <div className={`text-3xl font-bold mb-3 ${tier === 'high' ? 'text-emerald-600 dark:text-emerald-400' : tier === 'mid' ? 'text-orange-500 dark:text-orange-400' : 'text-red-500 dark:text-red-400'}`}>
        {Math.round(score)}%
      </div>
      <div className="score-bar-track">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ background: `linear-gradient(90deg, ${barColor}, ${barColor}dd)` }}
        />
      </div>
    </motion.button>
  );
};

const AnalysisPage = () => {
  const { t } = useLang();
  const [file, setFile]                   = useState(null);
  const [isAnalyzing, setIsAnalyzing]     = useState(false);
  const [result, setResult]               = useState(null);
  const [error, setError]                 = useState(null);
  const [activeLang, setActiveLang]       = useState('english');
  const [history, setHistory]             = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [isDragOver, setIsDragOver]       = useState(false);
  const [searchQuery, setSearchQuery]     = useState('');
  const [objective, setObjective]         = useState(null);
  const { addToast } = useToast();

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/analyze/history`);
      if (res.ok) setHistory(await res.json());
    } catch { /* ignore */ }
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f && f.type === 'application/pdf') { setFile(f); setError(null); }
    else { setError(t('analyze.error')); setFile(null); }
  };

  const handleDrop = (e) => {
    e.preventDefault(); setIsDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type === 'application/pdf') { setFile(f); setError(null); }
    else setError(t('analyze.error'));
  };

  const handleUpload = async () => {
    if (!file || !objective) return;
    setIsAnalyzing(true); setError(null);
    const fd = new FormData();
    fd.append('pdf', file);
    fd.append('objective', objective);
    try {
      const res = await fetch('http://localhost:8000/api/analyze/analyze-profile', { method: 'POST', body: fd });
      if (!res.ok) throw new Error('Analysis failed. Please try again.');
      setResult(await res.json());
      fetchHistory();
      addToast(t('analyze.toast'), 'success');
    } catch (err) { setError(err.message); addToast(err.message, 'error'); }
    finally { setIsAnalyzing(false); }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!confirm('Delete this analysis?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/analyze/history/${id}`, { method: 'DELETE' });
      if (res.ok) fetchHistory();
    } catch { /* ignore */ }
  };

  const handleClearHistory = async () => {
    if (!confirm('Clear all history?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/analyze/history`, { method: 'DELETE' });
      if (res.ok) setHistory([]);
    } catch { /* ignore */ }
  };

  const sectionEntries = result ? Object.entries(result.section_scores || {}) : [];

  return (
    <div className="min-h-screen zoho-gradient-section">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 mb-8 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          {t('analyze.back')}
        </Link>

        {!result ? (
          <div className="grid lg:grid-cols-12 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-8"
            >
              {isAnalyzing ? (
                <ResultSkeleton />
              ) : !objective ? (
              <div className="zoho-card-accent zoho-overlay-shine p-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                    <LayoutDashboard size={26} className="text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t('analyze.workspace')}</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">{t('analyze.objectiveDesc')}</p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {OBJECTIVES.map((obj) => {
                    const Icon = obj.icon;
                    const objData = t(`analyze.objectives.${obj.key}`);
                    const isSelected = objective === obj.key;
                    return (
                      <motion.button
                        key={obj.key}
                        onClick={() => setObjective(obj.key)}
                        whileHover={{ scale: 1.01, x: 2 }}
                        whileTap={{ scale: 0.99 }}
                        className={`relative flex items-center gap-5 p-5 rounded-2xl text-left transition-all duration-300 border ${
                          isSelected
                            ? 'bg-primary/5 dark:bg-primary/10 border-primary/30 dark:border-primary/50 shadow-md shadow-primary/5'
                            : 'bg-white dark:bg-slate-900/50 border-slate-100 dark:border-slate-700 hover:border-primary/20 dark:hover:border-blue-500/20 hover:shadow-sm'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${obj.color} flex items-center justify-center shadow-lg shrink-0`}>
                          <Icon size={22} className="text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-slate-900 dark:text-white">{typeof objData === 'object' ? objData.title : objData}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{typeof objData === 'object' ? objData.desc : ''}</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'border-primary bg-primary dark:border-blue-400 dark:bg-blue-400'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {isSelected && <CheckCircle2 size={14} className="text-white" />}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <p className="text-xs text-slate-400 dark:text-slate-500">Pick one objective to tailor your analysis</p>
                </div>
              </div>
              ) : (
              <div className="zoho-card-accent zoho-overlay-shine p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                  <Target size={26} className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t('analyze.title')}</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{t('analyze.subtitle')}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-blue-500/20">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shrink-0">
                  {(() => {
                    const active = OBJECTIVES.find(o => o.key === objective);
                    if (active) {
                      const Icon = active.icon;
                      return <Icon size={16} className="text-white" />;
                    }
                    return null;
                  })()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t('analyze.objective')}</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t(`analyze.objectives.${objective}.title`)}</p>
                </div>
                <button onClick={() => setObjective(null)}
                  className="text-xs font-medium text-primary dark:text-blue-400 hover:underline shrink-0">
                  Change
                </button>
              </div>

              <div onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                   onDragLeave={() => setIsDragOver(false)}
                   onDrop={handleDrop}>
                <label className="block cursor-pointer group">
                  <input type="file" onChange={handleFileChange} accept=".pdf" className="hidden" />
                  <div className={`relative rounded-2xl border-2 border-dashed p-14 text-center transition-all duration-300 ${
                    isDragOver
                      ? 'border-primary bg-primary/5 dark:bg-primary/10'
                      : file
                      ? 'border-emerald-300 bg-emerald-50/50 dark:bg-emerald-950/20'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 group-hover:border-primary/50 dark:group-hover:border-blue-500/50 group-hover:bg-primary/5 dark:group-hover:bg-primary/10'
                  }`}>
                    {file ? (
                      <div className="flex items-center justify-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
                          <CheckCircle2 size={22} className="text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-slate-900 dark:text-white text-sm truncate max-w-xs">{file.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t('analyze.ready')}</p>
                        </div>
                        <button onClick={(e) => { e.preventDefault(); setFile(null); }}
                                className="ml-2 w-9 h-9 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-900 transition-all">
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 dark:border-blue-500/20 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                          <Upload size={26} className="text-primary dark:text-blue-400" />
                        </div>
                        <p className="text-base font-semibold text-slate-800 dark:text-white mb-1">
                          {t('analyze.dropzone')}
                        </p>
                        <p className="text-sm text-slate-400 dark:text-slate-500">
                          {t('analyze.browse')}
                        </p>
                        <p className="text-xs text-slate-300 dark:text-slate-600 mt-4">{t('analyze.pdfOnly')}</p>
                      </>
                    )}
                  </div>
                </label>
              </div>

              {error && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900 text-red-600 dark:text-red-400 text-sm font-medium">
                  <AlertCircle size={18} className="shrink-0" />
                  {error}
                </motion.div>
              )}

              <button onClick={handleUpload} disabled={!file || !objective || isAnalyzing}
                className={`mt-6 btn-primary w-full justify-center py-3.5 text-base ${(!file || !objective || isAnalyzing) ? 'opacity-50 pointer-events-none' : ''}`}>
                {isAnalyzing ? (
                  <><Loader2 size={20} className="animate-spin" /> {t('analyze.analyzing')}</>
                ) : (
                  <><Zap size={20} /> {t('analyze.generate')}</>
                )}
              </button>

              <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-700 grid grid-cols-3 gap-4">
                {t('analyze.steps').map((label, i) => {
                  const stepIcons = [<Upload size={16} />, <Brain size={16} />, <FileText size={16} />];
                  return (
                    <div key={i} className="text-center">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 dark:border-blue-500/20 flex items-center justify-center mx-auto mb-2.5 text-primary dark:text-blue-400">
                        {stepIcons[i]}
                      </div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                    </div>
                  );
                })}
              </div>
              </div>
              )}
            </motion.div>

            {history.length > 0 && (
              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                className="lg:col-span-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-slate-900 dark:text-white text-base">{t('analyze.history')}</h2>
                  <div className="flex items-center gap-2">
                    {history.length > 1 && (
                      <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                        avg {Math.round(history.reduce((a, e) => a + (e.global_score || 0), 0) / history.length)}%
                      </span>
                    )}
                    <button onClick={handleClearHistory}
                      className="btn-ghost text-xs text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 p-2"
                      title={t('analyze.clear')}><Trash2 size={15} /></button>
                  </div>
                </div>
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('analyze.search')}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                  />
                </div>
                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {history.filter((e) => (e.candidate_name || '').toLowerCase().includes(searchQuery.toLowerCase())).map((entry) => {
                    const score = entry.global_score || 0;
                    const otherScores = history.filter((e) => e.id !== entry.id && e.global_score != null).map((e) => e.global_score);
                    const avg = otherScores.length > 0 ? otherScores.reduce((a, s) => a + s, 0) / otherScores.length : null;
                    const trend = avg !== null ? score - avg : null;
                    return (
                    <div key={entry.id} onClick={() => entry.report && setResult(entry)}
                      className={`zoho-card p-5 group transition-all ${entry.report ? 'cursor-pointer' : 'opacity-50'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center">
                            <User size={16} className="text-primary dark:text-blue-400" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-slate-900 dark:text-white truncate max-w-[110px]">
                              {entry.candidate_name}
                            </p>
                            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                              {new Date(entry.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <button onClick={(e) => handleDelete(e, entry.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 opacity-0 group-hover:opacity-100 transition-all">
                          <X size={13} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{t('analyze.score')}</span>
                          {trend !== null && trend !== 0 && (
                            <span className={`flex items-center gap-0.5 text-[10px] font-bold ${trend > 0 ? 'text-emerald-500' : 'text-red-400'}`}>
                              {trend > 0 ? <TrendUp size={10} /> : <TrendingDown size={10} />}
                              {Math.abs(trend).toFixed(0)}%
                            </span>
                          )}
                        </div>
                        <span className={`text-lg font-bold ${
                          score >= 70 ? 'text-emerald-600 dark:text-emerald-400' :
                          score >= 45 ? 'text-orange-500 dark:text-orange-400' : 'text-red-500 dark:text-red-400'
                        }`}>{score}%</span>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
    <div className="zoho-card-accent p-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-8">
                <CircularScore score={result.global_score} size={110} />
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                      <User size={18} className="text-white" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                        {result.candidate_name || 'Candidate'}
                      </h1>
                      {result.objective && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary dark:text-blue-400 bg-primary/5 dark:bg-primary/10 px-2.5 py-1 rounded-full mt-1">
                          {(() => {
                            const active = OBJECTIVES.find(o => o.key === result.objective);
                            if (active) {
                              const Icon = active.icon;
                              return <><Icon size={12} /> {t(`analyze.objectives.${result.objective}.title`)}</>;
                            }
                            return result.objective;
                          })()}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wide font-medium">{t('analyze.overall')}</p>
                </div>
              </div>
              <button onClick={() => setResult(null)} className="btn-outline shrink-0">{t('analyze.newAnalysis')}</button>
            </div>

            {sectionEntries.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 size={18} className="text-primary dark:text-blue-400" />
                  <h2 className="font-bold text-slate-900 dark:text-white">{t('analyze.scores')}</h2>
                  <span className="text-sm text-slate-400 dark:text-slate-500">{t('analyze.click')}</span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {sectionEntries.map(([section, score]) => (
                    <SectionCard key={section} name={section} score={score} onClick={() => setSelectedSection(section)} />
                  ))}
                </div>
              </div>
            )}

            <div className="zoho-card-accent zoho-overlay-shine overflow-hidden">
              <div className="flex border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
                {['english', 'french'].map((lang) => (
                  <button key={lang} onClick={() => setActiveLang(lang)}
                    className={`py-4 px-6 text-sm font-semibold transition-all border-b-2 ${
                      lang === activeLang
                        ? 'text-primary dark:text-blue-400 border-primary dark:border-blue-400 bg-white dark:bg-slate-900'
                        : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-slate-700 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-slate-900/50'
                    }`}>
                    {lang === 'english' ? t('analyze.english') : t('analyze.french')}
                  </button>
                ))}
                <div className="ml-auto px-4 flex items-center">
                  <a href={`${API_BASE}/api/analyze/download-pdf/${result.id}/${activeLang}`}
                     target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !px-4 text-xs">
                    <Download size={14} /> {t('analyze.download')}
                  </a>
                </div>
              </div>

              <div className="p-8 md:p-12 prose prose-slate dark:prose-invert max-w-none">
                <ReactMarkdown
                  components={{
                    h1: ({ node, ...props }) => (
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 pb-4 border-b border-slate-100 dark:border-slate-700" {...props} />
                    ),
                    h2: ({ node, ...props }) => (
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-4" {...props} />
                    ),
                    h3: ({ node, ...props }) => (
                      <h3 className="text-base font-bold text-primary dark:text-blue-400 mt-6 mb-3 uppercase tracking-wide" {...props} />
                    ),
                    p: ({ node, ...props }) => (
                      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4" {...props} />
                    ),
                    ul: ({ node, ...props }) => (
                      <ul className="list-none space-y-2.5 pl-0 mb-6" {...props} />
                    ),
                    li: ({ node, ...props }) => (
                      <li className="flex gap-3 items-start text-sm">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 size={12} className="text-white" />
                        </div>
                        <span className="text-slate-600 dark:text-slate-300">{props.children}</span>
                      </li>
                    ),
                    strong: ({ node, ...props }) => (
                      <strong className="text-slate-800 dark:text-white font-semibold" {...props} />
                    ),
                    code: ({ node, ...props }) => (
                      <code className="bg-primary-50 dark:bg-primary-900/30 text-primary dark:text-blue-300 px-2 py-0.5 rounded text-xs font-mono" {...props} />
                    ),
                  }}
                >
                  {(result.report && result.report[activeLang]) || ''}
                </ReactMarkdown>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selectedSection && result && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedSection(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative w-full max-w-2xl zoho-card-accent max-h-[85vh] flex flex-col shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg">
                    <FileText size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{selectedSection}</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{t('analyze.modal')}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedSection(null)}
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 transition-all">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-5">
                {result.analysis_results?.[selectedSection] && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-primary dark:text-blue-400 uppercase tracking-wide">
                      <Wand2 size={16} /> {t('analyze.recommendation')}
                    </div>
                    {result.analysis_results[selectedSection].issues?.length > 0 && (
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-red-50 to-red-50/50 dark:from-red-950/20 dark:to-red-950/10 border border-red-100 dark:border-red-900/50">
                        <h4 className="flex items-center gap-2 text-sm font-bold text-red-700 dark:text-red-400 mb-3">
                          <AlertCircle size={16} /> {t('analyze.issues')}
                        </h4>
                        <ul className="space-y-2">
                          {result.analysis_results[selectedSection].issues.map((issue, idx) => (
                            <li key={idx} className="text-sm text-red-600 dark:text-red-400 flex gap-2">
                              <span className="shrink-0">&bull;</span>{issue}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {result.analysis_results[selectedSection].suggest && (
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-primary-50 dark:from-blue-950/20 dark:to-primary-950/20 border border-blue-100 dark:border-blue-900/50">
                        <h4 className="flex items-center gap-2 text-sm font-bold text-primary dark:text-blue-400 mb-3">
                          <Lightbulb size={16} /> {t('analyze.recommendation')}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{result.analysis_results[selectedSection].suggest}</p>
                      </div>
                    )}
                  </div>
                )}
                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <FileText size={13} /> {t('analyze.content')}
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                    {result.raw_sections?.[selectedSection] || 'No content found for this section.'}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnalysisPage;

const Brain = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a4 4 0 0 1 4 4c0 1.1-.4 2-1 2.8V11h2a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-2v-5M8 11h2V8.8A4 4 0 0 1 8 6a4 4 0 0 1 4-4" />
    <path d="M12 22a4 4 0 0 1-4-4c0-1.1.4-2 1-2.8V13H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h2" />
  </svg>
);
