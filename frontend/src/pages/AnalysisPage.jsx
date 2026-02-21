import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, ArrowLeft, BarChart3, Zap, Shield, Wand2, Star, Clock, User, Trash2, X, PlusCircle, Lightbulb, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

const AnalysisPage = () => {
    const [file, setFile] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [activeLang, setLang] = useState('english');
    const [history, setHistory] = useState([]);
    const [selectedSection, setSelectedSection] = useState(null);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/analyze/history');
            if (response.ok) {
                const data = await response.json();
                setHistory(data);
            }
        } catch (err) {
            console.error("Failed to fetch history:", err);
        }
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'application/pdf') {
            setFile(selectedFile);
            setError(null);
        } else {
            setError('Please upload a valid PDF file.');
            setFile(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setIsAnalyzing(true);
        setError(null);

        const formData = new FormData();
        formData.append('pdf', file);

        try {
            const response = await fetch('http://localhost:8000/api/analyze/analyze-profile', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Analysis failed. Please try again.');
            }

            const data = await response.json();
            setResult(data);
            fetchHistory(); // Refresh history after new analysis
        } catch (err) {
            setError(err.message);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleDeleteHistoryItem = async (e, id) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this analysis?')) return;

        try {
            const response = await fetch(`http://localhost:8000/api/analyze/history/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                fetchHistory();
            }
        } catch (err) {
            console.error("Failed to delete item:", err);
        }
    };

    const handleClearHistory = async () => {
        if (!confirm('Are you sure you want to clear ALL history?')) return;

        try {
            const response = await fetch('http://localhost:8000/api/analyze/history', {
                method: 'DELETE',
            });
            if (response.ok) {
                setHistory([]);
            }
        } catch (err) {
            console.error("Failed to clear history:", err);
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary mb-8 transition-colors group">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Home
                </Link>

                {!result ? (
                    <div className="space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-panel p-12 rounded-[2.5rem] text-center"
                        >
                            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-8">
                                <Upload size={32} />
                            </div>
                            <h1 className="text-4xl font-bold font-outfit mb-4">Master Your Presence</h1>
                            <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-md mx-auto">
                                Upload your LinkedIn profile to see how you can attract your dream audience and grow your professional brand.
                            </p>

                            <div className="relative group max-w-md mx-auto">
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                    accept=".pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                <div className={`border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ${file ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-white/10 group-hover:border-primary/50'
                                    }`}>
                                    {file ? (
                                        <div className="flex items-center justify-center gap-3 text-primary font-medium">
                                            <FileText size={20} />
                                            {file.name}
                                        </div>
                                    ) : (
                                        <div className="text-slate-400">
                                            <span className="text-primary font-semibold">Click to upload</span> or drag and drop
                                        </div>
                                    )}
                                </div>
                            </div>

                            {error && (
                                <div className="mt-6 flex items-center justify-center gap-2 text-rose-500 text-sm font-medium">
                                    <AlertCircle size={16} />
                                    {error}
                                </div>
                            )}

                            <button
                                onClick={handleUpload}
                                disabled={!file || isAnalyzing}
                                className={`mt-10 premium-button w-full max-w-sm !py-4 flex items-center justify-center gap-3 ${(!file || isAnalyzing) && 'opacity-50 cursor-not-allowed grayscale'
                                    }`}
                            >
                                {isAnalyzing ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Analyzing with AI...
                                    </>
                                ) : (
                                    <>
                                        <Zap size={20} fill="currentColor" />
                                        Start Analysis
                                    </>
                                )}
                            </button>
                        </motion.div>

                        {/* Recent Analyses Section */}
                        {history.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 text-slate-400 uppercase tracking-widest text-xs font-bold">
                                        <Clock size={16} />
                                        Recent Analyses
                                    </div>
                                    <button
                                        onClick={handleClearHistory}
                                        className="text-xs text-rose-500 font-bold uppercase tracking-wider hover:opacity-80 transition-opacity flex items-center gap-1"
                                    >
                                        <Trash2 size={12} />
                                        Clear History
                                    </button>
                                </div>
                                <div className="grid gap-4">
                                    {history.map((entry) => (
                                        <div
                                            key={entry.id}
                                            onClick={() => entry.report && setResult(entry)}
                                            className={`glass-panel p-6 rounded-2xl flex items-center justify-between group transition-all ${entry.report ? 'cursor-pointer hover:border-primary/50 hover:bg-primary/5' : 'opacity-80'}`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                                                    <User size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{entry.candidate_name}</h4>
                                                    <p className="text-xs text-slate-500">{new Date(entry.timestamp).toLocaleDateString()} • {new Date(entry.timestamp).toLocaleTimeString()}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <div className="text-right">
                                                    <span className={`text-lg font-bold font-outfit ${entry.global_score >= 80 ? 'text-emerald-500' : entry.global_score >= 60 ? 'text-blue-500' : entry.global_score >= 40 ? 'text-amber-500' : 'text-rose-500'}`}>
                                                        {entry.global_score}%
                                                    </span>
                                                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Global Score</p>
                                                </div>
                                                <button
                                                    onClick={(e) => handleDeleteHistoryItem(e, entry.id)}
                                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        {/* Global Score Header */}
                        <div className="glass-panel p-8 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="flex items-center gap-6">
                                <div className="relative flex items-center justify-center">
                                    <svg className="w-24 h-24">
                                        <circle
                                            cx="48" cy="48" r="44"
                                            className="stroke-slate-100 dark:stroke-white/5 fill-none"
                                            strokeWidth="8"
                                        />
                                        <circle
                                            cx="48" cy="48" r="44"
                                            className="stroke-primary fill-none transition-all duration-1000"
                                            strokeWidth="8"
                                            strokeDasharray={276}
                                            strokeDashoffset={276 - (276 * result.global_score) / 100}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <span className="absolute text-2xl font-bold font-outfit">{result.global_score}%</span>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-primary font-bold font-outfit text-xl">
                                        <User size={20} />
                                        {result.candidate_name}
                                    </div>
                                    <h2 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Analyse de visibilité</h2>
                                    <p className="text-slate-400 text-xs">Évaluation de votre impact sur votre audience cible</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setResult(null)}
                                className="px-6 py-2 rounded-xl text-sm font-medium bg-slate-100 dark:bg-white/5 hover:bg-slate-200 transition-colors"
                            >
                                Analyser un autre profil
                            </button>
                        </div>

                        {/* Content Sections - Clickable for details */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-slate-400 uppercase tracking-widest text-xs font-bold pl-2 cursor-default">
                                <BarChart3 size={14} />
                                Détails de votre profil (Cliquez pour améliorer)
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {Object.entries(result.section_scores).map(([section, score]) => (
                                    <motion.div
                                        key={section}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        onClick={() => setSelectedSection(section)}
                                        className="glass-panel p-5 rounded-2xl flex flex-col gap-2 relative overflow-hidden group cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 group-hover:text-primary transition-colors">{section}</span>
                                            <span className={`text-lg font-bold font-outfit ${score >= 80 ? 'text-emerald-500' : score >= 60 ? 'text-blue-500' : score >= 40 ? 'text-amber-500' : 'text-rose-500'}`}>
                                                {Math.round(score)}%
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${score}%` }}
                                                transition={{ duration: 1, delay: 0.5 }}
                                                className={`h-full rounded-full ${score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-blue-500' : score >= 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
                                            />
                                        </div>
                                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <PlusCircle size={14} className="text-primary" />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Detailed Report with Tabs */}
                        <div className="glass-panel rounded-[2.5rem] overflow-hidden">
                            <div className="flex border-b border-slate-200 dark:border-white/10">
                                {['english', 'french'].map((lang) => (
                                    <button
                                        key={lang}
                                        onClick={() => setLang(lang)}
                                        className={`py-4 px-6 text-sm font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${lang === activeLang
                                            ? 'text-primary bg-primary/5'
                                            : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                            }`}
                                    >
                                        {lang === 'english' ? '🇬🇧 English Report' : '🇫🇷 Rapport Français'}
                                    </button>
                                ))}
                            </div>
                            <div className="p-4 bg-slate-50 dark:bg-white/5 flex items-center justify-between border-b border-slate-200 dark:border-white/10">
                                <div className="text-xs text-slate-500 font-medium px-4">
                                    Conseil : Téléchargez votre rapport pour le consulter hors ligne
                                </div>
                                <a
                                    href={`http://localhost:8000/api/analyze/download-pdf/${result.id}/${activeLang}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                                >
                                    <Download size={14} />
                                    Télécharger le PDF ({activeLang === 'english' ? 'EN' : 'FR'})
                                </a>
                            </div>
                            <div className="p-8 md:p-12 prose dark:prose-invert max-w-none">
                                <ReactMarkdown
                                    components={{
                                        h1: ({ node, ...props }) => <h1 className="text-3xl font-bold font-outfit mb-6 text-gradient" {...props} />,
                                        h2: ({ node, ...props }) => <h2 className="text-2xl font-bold font-outfit mt-8 mb-4 border-b border-slate-200 dark:border-white/10 pb-2" {...props} />,
                                        h3: ({ node, ...props }) => <h3 className="text-xl font-bold mt-6 mb-3 text-primary" {...props} />,
                                        ul: ({ node, ...props }) => <ul className="list-none space-y-3 pl-0" {...props} />,
                                        li: ({ node, ...props }) => (
                                            <li className="flex gap-3 items-start" {...props}>
                                                <CheckCircle2 size={18} className="text-emerald-500 mt-1 flex-shrink-0" />
                                                <span className="text-slate-600 dark:text-slate-300">{props.children}</span>
                                            </li>
                                        ),
                                        p: ({ node, ...props }) => <p className="leading-relaxed text-slate-600 dark:text-slate-400" {...props} />,
                                        code: ({ node, ...props }) => <code className="bg-slate-100 dark:bg-white/5 px-1.5 py-0.5 rounded text-primary font-mono text-sm" {...props} />,
                                        strong: ({ node, ...props }) => <strong className="text-slate-900 dark:text-white font-bold" {...props} />,
                                    }}
                                >
                                    {result.report[activeLang]}
                                </ReactMarkdown>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Section Detail Modal */}
            <AnimatePresence>
                {selectedSection && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedSection(null)}
                            className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-2xl glass-panel p-0 rounded-[2.5rem] overflow-hidden shadow-2xl overflow-y-auto max-h-[80vh]"
                        >
                            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold font-outfit uppercase tracking-wider">{selectedSection}</h3>
                                        <p className="text-xs text-slate-500">Votre contenu & conseils d'optimisation</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedSection(null)}
                                    className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-8 space-y-8">
                                {/* AI Analysis Summary */}
                                {result.analysis_results[selectedSection] && (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
                                            <Wand2 size={16} />
                                            Conseils d'optimisation IA
                                        </div>
                                        <div className="grid gap-4">
                                            {result.analysis_results[selectedSection].issues?.length > 0 && (
                                                <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/10">
                                                    <h4 className="text-rose-500 font-bold text-sm mb-2 flex items-center gap-2">
                                                        <AlertCircle size={14} /> Points à améliorer
                                                    </h4>
                                                    <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2 list-disc pl-4">
                                                        {result.analysis_results[selectedSection].issues.map((issue, idx) => (
                                                            <li key={idx}>{issue}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                            {result.analysis_results[selectedSection].suggest && (
                                                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                                                    <h4 className="text-emerald-500 font-bold text-sm mb-2 flex items-center gap-2">
                                                        <Lightbulb size={14} /> Astuce de pro
                                                    </h4>
                                                    <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                                                        "{result.analysis_results[selectedSection].suggest}"
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Raw Content */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase tracking-wider">
                                        <FileText size={16} />
                                        Votre contenu actuel
                                    </div>
                                    <div className="p-6 rounded-2xl bg-slate-100 dark:bg-white/5 font-mono text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap leading-relaxed border border-slate-200 dark:border-white/5">
                                        {result.raw_sections?.[selectedSection] || "Aucun contenu trouvé pour cette section."}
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
