import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Menu, X, ArrowRight, Layout, Zap, BarChart3, Shield, Star, Github, Twitter, Linkedin, Mail, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnalysisPage from './pages/AnalysisPage';

// --- Utility for class merging ---
const cn = (...classes) => classes.filter(Boolean).join(' ');

// --- Components ---

const Navbar = ({ isDark, toggleTheme }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500",
            isScrolled ? "top-2" : "top-4"
        )}>
            <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                        <Zap size={20} fill="white" />
                    </div>
                    <span className="text-xl font-bold font-outfit tracking-tight">Linky<span className="text-primary">AI</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {['Features', 'Why Linky?', 'Pricing'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                            className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                    <Link to="/analyze" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">Analyze</Link>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleTheme}
                        className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-slate-600 dark:text-slate-400"
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <Link
                        to="/analyze"
                        className="hidden sm:flex premium-button !py-2 !px-5 text-sm"
                    >
                        Get Started
                    </Link>

                    <button
                        className="md:hidden p-2 text-slate-600 dark:text-slate-400"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (mobileMenuOpen &&
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-20 left-0 right-0 glass-panel rounded-3xl p-6 md:hidden flex flex-col gap-4 shadow-2xl"
                    >
                        {['Features', 'Why Linky?', 'Pricing', 'Analyze'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-lg font-medium p-2 hover:text-primary transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                        <button className="premium-button w-full mt-2">Sign Up</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute top-40 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold font-outfit leading-[1.1] mb-6">
                        Turn Your Profile Into a <span className="text-gradient">Visibility & Opportunity Engine</span>
                    </h1>
                    <div className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-xl space-y-4">
                        <p>
                            Your profile is more than a digital presence — it’s a strategic tool.
                            Through smart profile optimization, we help you stand out in crowded spaces, attract the right audience, and transform profile views into real opportunities.
                        </p>
                        <p className="font-semibold text-slate-900 dark:text-white">
                            Your profile shouldn’t just exist. It should work for you.
                        </p>
                    </div>

                    <div className="flex gap-4 items-start">
                        <Link to="/analyze" className="premium-button flex items-center gap-2 group">
                            Start Attracting More Visitors
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative"
                >
                    <div className="relative z-10 glass-panel p-8 rounded-3xl border-white/20 shadow-[0_0_50px_-12px_rgba(99,102,241,0.5)] overflow-hidden group">
                        <div className="absolute inset-0 bg-premium-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-700" />

                        <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-8 mb-6 border border-slate-200 dark:border-white/10">
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                                <FileText size={24} />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Start Your Free Analysis</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                                Get instant feedback on your profile and see how you rank against top professionals.
                            </p>
                            <Link to="/analyze" className="w-full premium-button inline-block text-center rounded-xl py-4">
                                Get Started
                            </Link>
                        </div>

                        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-widest">
                            <span>Trusted by 10k+ users</span>
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-[#1a1a1c] bg-slate-200 flex items-center justify-center text-[10px] text-slate-600">
                                        U{i}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/30 blur-2xl rounded-full animate-pulse" />
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
                </motion.div>
            </div>
        </section>
    );
};

const Features = () => {
    const items = [
        {
            icon: <Star className="text-blue-500" />,
            title: "Stand Out Instantly",
            desc: "Get direct insight into how your headline and summary sound to your target audience."
        },
        {
            icon: <Zap className="text-purple-500" />,
            title: "Authority Building",
            desc: "Expert tips to position yourself as a leader in your industry and gain instant credibility."
        },
        {
            icon: <CheckCircle2 className="text-yellow-500" />,
            title: "Audience Attraction",
            desc: "Ready-to-use hooks and summaries designed to stop the scroll and spark conversations."
        }
    ];

    return (
        <section id="features" className="py-24 bg-slate-50/50 dark:bg-transparent">
            <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 font-outfit">Why Analyze Your Profile?</h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Your LinkedIn profile is your landing page. Ensure it converts visitors into opportunities.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
                {items.map((item, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -10 }}
                        className="glass-card p-8 rounded-3xl"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-6 text-2xl">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                            {item.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

const HowItWorks = () => {
    const steps = [
        {
            number: "1",
            title: "Upload Your Profile",
            desc: "Securely upload your LinkedIn PDF export to begin the deep audit."
        },
        {
            number: "2",
            title: "Get AI Analysis",
            desc: "Our multi-agent AI evaluates every section with detailed industry-standard scoring."
        },
        {
            number: "3",
            title: "Implement & Grow",
            desc: "Apply personalized bilingual recommendations and watch your profile shine."
        }
    ];

    return (
        <section id="why-linky?" className="py-20 px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto bg-premium-gradient rounded-[2.5rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl"
            >
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full -ml-32 -mb-32 blur-3xl" />

                <div className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit text-center mb-16">How Linky Works</h2>

                    <div className="grid md:grid-cols-3 gap-12">
                        {steps.map((step, i) => (
                            <div key={i} className="flex flex-col items-center text-center gap-6">
                                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl font-bold border border-white/30 shadow-xl">
                                    {step.number}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-3 font-outfit">{step.title}</h3>
                                    <p className="text-white/80 text-sm leading-relaxed max-w-[280px]">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    const tiers = [
        {
            name: "Free",
            price: "0",
            features: ["1 monthly profile review", "Growth insights", "Audience tips", "Email support"],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional",
            price: isAnnual ? "23" : "29", // Fix: 20% of 29 is ~6, 29-6=23
            features: ["Unlimited profile reviews", "Deep audience insights", "Personalized strategy", "Ready-to-use hooks", "Authority building tips", "Priority support"],
            cta: "Start Free Trial",
            popular: true
        },
        {
            name: "Enterprise",
            price: isAnnual ? "79" : "99",
            features: ["Everything in Professional", "Team growth dashboard", "Bulk profile analysis", "Custom branding", "API access", "Strategy consulting"],
            cta: "Contact Sales",
            popular: false
        }
    ];

    return (
        <section id="pricing" className="py-24">
            <div className="max-w-7xl mx-auto px-6 text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 font-outfit">Simple, Transparent Pricing</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-10">Choose the plan that fits your needs. Upgrade, downgrade, or cancel anytime.</p>

                <div className="flex items-center justify-center gap-4 mb-16">
                    <span className={cn("text-sm font-medium", !isAnnual ? "text-primary" : "text-slate-400")}>Monthly</span>
                    <button
                        onClick={() => setIsAnnual(!isAnnual)}
                        className="w-12 h-6 rounded-full bg-slate-200 dark:bg-white/10 relative transition-colors"
                    >
                        <div className={cn(
                            "absolute top-1 w-4 h-4 rounded-full bg-primary transition-all duration-300",
                            isAnnual ? "left-7" : "left-1"
                        )} />
                    </button>
                    <span className={cn("text-sm font-medium", isAnnual ? "text-primary" : "text-slate-400")}>Annual</span>
                    <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-bold px-2 py-1 rounded-full border border-emerald-500/20">SAVE 20%</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
                {tiers.map((tier, i) => (
                    <div
                        key={i}
                        className={cn(
                            "glass-card p-8 rounded-[2rem] flex flex-col relative overflow-hidden",
                            tier.popular && "ring-2 ring-primary scale-105 z-10"
                        )}
                    >
                        {tier.popular && (
                            <div className="absolute top-0 right-0 left-0 bg-primary text-white text-[10px] font-bold py-1.5 text-center flex items-center justify-center gap-1 uppercase tracking-widest">
                                <Star size={10} fill="white" /> Most Popular
                            </div>
                        )}

                        <div className="mb-8 mt-4">
                            <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold font-outfit">${tier.price}</span>
                                <span className="text-slate-500 text-sm">/month</span>
                            </div>
                        </div>

                        <button className={cn(
                            "w-full py-3 rounded-xl font-bold mb-8 transition-all hover:scale-[1.02]",
                            tier.popular ? "premium-button" : "bg-slate-100 dark:bg-white/5 hover:bg-slate-200"
                        )}>
                            {tier.cta}
                        </button>

                        <div className="space-y-4 flex-grow">
                            {tier.features.map((feature, j) => (
                                <div key={j} className="flex items-start gap-3 text-sm text-slate-500 dark:text-slate-400">
                                    <CheckCircle2 size={16} className="text-primary mt-0.5" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="pt-24 pb-12 border-t border-slate-200 dark:border-white/5">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
                <div className="col-span-2">
                    <Link to="/" className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-premium-gradient rounded-lg flex items-center justify-center text-white shadow-md">
                            <Zap size={16} fill="white" />
                        </div>
                        <span className="text-xl font-bold font-outfit tracking-tight">Linky<span className="text-primary">AI</span></span>
                    </Link>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed max-w-sm">
                        Empowering professionals to achieve their career goals through intelligent, AI-driven LinkedIn profile analysis.
                    </p>
                    <div className="flex gap-4">
                        {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                            <a key={i} href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-500 hover:text-primary transition-colors">
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Product</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Analytic Demo</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Resources</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">LinkedIn Guide</a></li>
                    </ul>
                </div>

                <div className="col-span-1">
                    <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Legal</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:row items-center justify-between gap-4">
                <p className="text-slate-500 text-xs">© 2025 Linky AI. All rights reserved.</p>
                <p className="text-slate-500 text-xs font-medium">Made by <span className="text-primary">LINKY TEAM</span></p>
            </div>
        </footer>
    );
};

const HomePage = () => {
    return (
        <main className="bg-white dark:bg-[#0a0a0b]">
            <Hero />
            <Features />
            <HowItWorks />
            <Pricing />
        </main>
    );
};

// --- Main App Component ---

const App = () => {
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="min-h-screen bg-white dark:bg-[#0a0a0b] text-slate-900 dark:text-slate-100 selection:bg-primary/30">
            <Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/analyze" element={<AnalysisPage />} />
            </Routes>

            <Footer />
        </div>
    );
}

export default App;
