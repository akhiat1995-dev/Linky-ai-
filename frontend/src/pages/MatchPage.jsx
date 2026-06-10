import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { API_BASE } from '../config';
import { useLang } from '../context/LangContext';
import {
  Upload, CheckCircle2, AlertCircle, Loader2,
  ArrowLeft, Target, User, X, FileText,
  LayoutDashboard, Briefcase, Users, Globe, Search as SearchIcon
} from 'lucide-react';

const OBJECTIVES = [
  { key: 'general',     icon: LayoutDashboard, color: 'from-slate-500 to-slate-600', label: 'General Review', desc: 'Standard ATS match analysis' },
  { key: 'get_a_job',   icon: Briefcase,       color: 'from-blue-500 to-blue-600',   label: 'Get a Job', desc: 'Match against job requirements' },
  { key: 'attract_clients', icon: Users,       color: 'from-emerald-500 to-emerald-600', label: 'Attract Clients', desc: 'Focus on expertise & trust signals' },
  { key: 'grow_network',    icon: Globe,       color: 'from-violet-500 to-violet-600', label: 'Grow Network', desc: 'Emphasize engagement & reach' },
  { key: 'optimize_seo',    icon: SearchIcon,  color: 'from-amber-500 to-amber-600', label: 'SEO Visibility', desc: 'Check keyword alignment' },
];

const MatchPage = () => {
  const { t } = useLang();
  const { addToast } = useToast();
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isMatching, setIsMatching] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [objective, setObjective] = useState(null);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f && f.type === 'application/pdf') { setFile(f); setError(null); }
    else { setError('Please upload a PDF file.'); setFile(null); }
  };

  const handleDrop = (e) => {
    e.preventDefault(); setIsDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type === 'application/pdf') { setFile(f); setError(null); }
    else setError('Please upload a PDF file.');
  };

  const handleMatch = async () => {
    if (!file || !jobDescription.trim() || !objective) return;
    setIsMatching(true); setError(null);
    const fd = new FormData();
    fd.append('pdf', file);
    fd.append('job_description', jobDescription);
    fd.append('objective', objective);
    try {
      const res = await fetch(`${API_BASE}/api/analyze/match-profile`, { method: 'POST', body: fd });
      if (!res.ok) throw new Error('Match analysis failed.');
      setResult(await res.json());
      addToast('ATS Match complete!', 'success');
    } catch (err) { setError(err.message); addToast(err.message, 'error'); }
    finally { setIsMatching(false); }
  };

  return (
    <div className="min-h-screen zoho-gradient-section">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 mb-8 transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {!result ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            {!objective ? (
            <div className="zoho-card-accent zoho-overlay-shine p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                  <LayoutDashboard size={26} className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Match Workspace</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Choose your objective to tailor the ATS match analysis</p>
                </div>
              </div>

              <div className="grid gap-4">
                {OBJECTIVES.map((obj) => {
                  const Icon = obj.icon;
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
                        <p className="font-semibold text-slate-900 dark:text-white">{obj.label}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{obj.desc}</p>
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
            </div>
            ) : (
            <div className="zoho-card-accent zoho-overlay-shine p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                  <Target size={26} className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">ATS Match</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Compare a LinkedIn profile against a job description</p>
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
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Objective</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{OBJECTIVES.find(o => o.key === objective)?.label}</p>
                </div>
                <button onClick={() => setObjective(null)}
                  className="text-xs font-medium text-primary dark:text-blue-400 hover:underline shrink-0">
                  Change
                </button>
              </div>

              <div onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                   onDragLeave={() => setIsDragOver(false)} onDrop={handleDrop}>
                <label className="block cursor-pointer group">
                  <input type="file" onChange={handleFileChange} accept=".pdf" className="hidden" />
                  <div className={`relative rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
                    isDragOver ? 'border-primary bg-primary/5 dark:bg-primary/10' : file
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
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Profile ready</p>
                        </div>
                        <button onClick={(e) => { e.preventDefault(); setFile(null); }}
                          className="ml-2 w-9 h-9 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-all">
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 dark:border-blue-500/20 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                          <Upload size={26} className="text-primary dark:text-blue-400" />
                        </div>
                        <p className="text-base font-semibold text-slate-800 dark:text-white mb-1">Drop LinkedIn PDF here</p>
                        <p className="text-sm text-slate-400 dark:text-slate-500">or click to browse</p>
                        <p className="text-xs text-slate-300 dark:text-slate-600 mt-4">PDF only</p>
                      </>
                    )}
                  </div>
                </label>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
                  <FileText size={14} /> Job Description
                </label>
                <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} rows={6}
                  placeholder="Paste the full job description here..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none" />
              </div>

              {error && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900 text-red-600 dark:text-red-400 text-sm font-medium">
                  <AlertCircle size={18} className="shrink-0" />
                  {error}
                </motion.div>
              )}

              <button onClick={handleMatch} disabled={!file || !jobDescription.trim() || !objective || isMatching}
                className={`mt-6 btn-primary w-full justify-center py-3.5 text-base ${(!file || !jobDescription.trim() || !objective || isMatching) ? 'opacity-50 pointer-events-none' : ''}`}>
                {isMatching ? (
                  <><Loader2 size={20} className="animate-spin" /> Analyzing Match...</>
                ) : (
                  <><Target size={20} /> Match Against Job</>
                )}
              </button>
            </div>
            )}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="zoho-card-accent zoho-overlay-shine p-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-8">
                <div className="relative w-[110px] h-[110px] flex items-center justify-center">
                  <svg width={110} height={110} className="-rotate-90">
                    <circle cx={55} cy={55} r={49} className="fill-none stroke-slate-100 dark:stroke-slate-700" strokeWidth="8" />
                    <circle cx={55} cy={55} r={49} className="fill-none transition-all duration-1000" strokeWidth="8" strokeLinecap="round"
                      stroke={result.overall_match >= 70 ? '#10B981' : result.overall_match >= 45 ? '#F59E0B' : '#EF4444'}
                      strokeDasharray={2 * Math.PI * 49}
                      strokeDashoffset={2 * Math.PI * 49 - (2 * Math.PI * 49 * result.overall_match) / 100} />
                  </svg>
                  <span className="absolute text-2xl font-bold text-slate-900 dark:text-white">{Math.round(result.overall_match)}</span>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                      <User size={18} className="text-white" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{result.candidate_name || 'Candidate'}</h1>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mt-1 ${
                        result.verdict === 'strong_match' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' :
                        result.verdict === 'good_match' ? 'bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-400 border border-blue-200 dark:border-blue-800' :
                        result.verdict === 'partial_match' ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800' :
                        'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800'
                      }`}>
                        {result.verdict === 'strong_match' ? 'Strong Match' : result.verdict === 'good_match' ? 'Good Match' : result.verdict === 'partial_match' ? 'Partial Match' : 'Weak Match'}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wide font-medium">ATS Match Score</p>
                </div>
              </div>
              <button onClick={() => setResult(null)} className="btn-outline shrink-0">New Match</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="zoho-card p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-400 mb-2">Summary (EN)</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{result.summary_en}</p>
              </div>
              <div className="zoho-card p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-400 mb-2">Résumé (FR)</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{result.summary_fr}</p>
              </div>
            </div>

            {result.sections && Object.keys(result.sections).length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Target size={18} className="text-primary dark:text-blue-400" />
                  <h2 className="font-bold text-slate-900 dark:text-white">Section Match Breakdown</h2>
                </div>
                <div className="space-y-4">
                  {Object.entries(result.sections).map(([section, data]) => (
                    <div key={section} className="zoho-card p-5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-slate-900 dark:text-white capitalize">{section}</h3>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${data.match || 0}%`, background: `linear-gradient(90deg, ${(data.match || 0) >= 70 ? '#10B981' : (data.match || 0) >= 45 ? '#F59E0B' : '#EF4444'}, ${(data.match || 0) >= 70 ? '#059669' : (data.match || 0) >= 45 ? '#D97706' : '#DC2626'})` }} />
                          </div>
                          <span className="text-sm font-bold text-slate-900 dark:text-white">{Math.round(data.match || 0)}%</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                            <CheckCircle2 size={12} /> Matched
                          </p>
                          {data.matched_items?.length > 0 ? (
                            <ul className="space-y-1">
                              {data.matched_items.map((item, i) => (
                                <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex gap-2">
                                  <span className="text-emerald-500 shrink-0">+</span> {item}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-xs text-slate-400 italic">None</p>
                          )}
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-red-500 dark:text-red-400 mb-2 flex items-center gap-1.5">
                            <AlertCircle size={12} /> Missing
                          </p>
                          {data.missing_items?.length > 0 ? (
                            <ul className="space-y-1">
                              {data.missing_items.map((item, i) => (
                                <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex gap-2">
                                  <span className="text-red-400 shrink-0">-</span> {item}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-xs text-slate-400 italic">None</p>
                          )}
                        </div>
                      </div>
                      {data.suggest && (
                        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary dark:text-blue-400 mb-1">Suggestion</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{data.suggest}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MatchPage;
