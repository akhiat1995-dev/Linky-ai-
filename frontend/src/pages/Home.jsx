import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, CheckCircle2, TrendingUp, Star,
  Zap, BarChart3, Target, Shield, Users,
  Upload, Brain, FileText, ChevronRight
} from 'lucide-react';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import { useLang } from '../context/LangContext';

const useReveal = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); io.unobserve(el); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, isVisible];
};

const Counter = ({ value, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useReveal();

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 1500;
    const step = Math.max(1, Math.floor(value / 60));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, duration / 60);
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
        {count}{suffix}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</div>
    </div>
  );
};

const Hero = () => {
  const { t } = useLang();
  const items = t('hero.items');
  const scoreItems = [
    { label: items[0] || 'Headline Optimization', score: 87 },
    { label: items[1] || 'About Section Impact',  score: 92 },
    { label: items[2] || 'Experience Depth',      score: 71 },
    { label: items[3] || 'Skills & Endorsements', score: 63 },
  ];

  return (
    <section className="section-hero zoho-mesh pt-20 pb-16 md:pt-24 md:pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-white dark:from-blue-950/20 dark:via-slate-950 dark:to-slate-950" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-blue-500/5 to-transparent rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-5">
              {t('hero.title1')}{' '}
              <span className="gradient-text">{t('hero.title2')}</span>
              {t('hero.title3')}
            </h1>

            <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-8 max-w-lg">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link to="/analyze" className="btn-primary text-sm px-7 py-3 group">
                {t('hero.cta')}
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link to="/match" className="btn-outline text-sm px-7 py-3 group">
                <Target size={16} /> ATS Match
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 border-t border-slate-100 dark:border-slate-800 pt-6">
              <Counter value={10000} suffix="+" label={t('hero.stats.profiles')} />
              <Counter value={49} suffix="/5" label={t('hero.stats.rating')} />
              <Counter value={94} suffix="%" label={t('hero.stats.improvement')} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-3xl blur-2xl" />

            <div className="relative zoho-card-accent !bg-white/95 dark:!bg-slate-900/95 p-7">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                    <BarChart3 size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{t('hero.cardTitle')}</div>
                    <div className="text-[11px] text-primary dark:text-blue-400 font-semibold uppercase tracking-wide">{t('hero.cardBadge')}</div>
                  </div>
                </div>
                <div className="badge-primary text-[10px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
                  <span className="ml-1">Live</span>
                </div>
              </div>

              <div className="space-y-4">
                {scoreItems.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
                      <span className="font-bold text-slate-900 dark:text-white">{item.score}%</span>
                    </div>
                    <div className="score-bar-track">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 1.2, delay: 0.5 + item.score * 0.005, ease: 'easeOut' }}
                        className="score-bar-fill"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">78<span className="text-base text-slate-400 dark:text-slate-500">/100</span></div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t('hero.overall')}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-green-600 dark:text-green-400">{t('hero.potential')}</div>
                  <div className="text-[11px] text-slate-400">{t('hero.optimization')}</div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-4 -left-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 shadow-xl flex items-center gap-2.5 glass-card"
            >
              <div className="w-8 h-8 rounded-xl bg-green-50 dark:bg-green-900/40 flex items-center justify-center">
                <CheckCircle2 size={16} className="text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">{t('hero.complete')}</div>
                <div className="text-[11px] text-slate-500">{t('hero.ready')}</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const companyColors = {
  Google: { text: 'text-blue-600 dark:text-blue-400', border: 'hover:border-blue-400 dark:hover:border-blue-500', bg: 'hover:bg-blue-50 dark:hover:bg-blue-950/30', badge: 'from-blue-500 to-blue-600' },
  Microsoft: { text: 'text-red-600 dark:text-red-400', border: 'hover:border-red-400 dark:hover:border-red-500', bg: 'hover:bg-red-50 dark:hover:bg-red-950/30', badge: 'from-red-500 to-red-600' },
  Amazon: { text: 'text-amber-600 dark:text-amber-400', border: 'hover:border-amber-400 dark:hover:border-amber-500', bg: 'hover:bg-amber-50 dark:hover:bg-amber-950/30', badge: 'from-amber-500 to-amber-600' },
  Meta: { text: 'text-blue-600 dark:text-blue-400', border: 'hover:border-blue-400 dark:hover:border-blue-500', bg: 'hover:bg-blue-50 dark:hover:bg-blue-950/30', badge: 'from-blue-500 to-blue-600' },
  Salesforce: { text: 'text-cyan-600 dark:text-cyan-400', border: 'hover:border-cyan-400 dark:hover:border-cyan-500', bg: 'hover:bg-cyan-50 dark:hover:bg-cyan-950/30', badge: 'from-cyan-500 to-cyan-600' },
  Adobe: { text: 'text-rose-600 dark:text-rose-400', border: 'hover:border-rose-400 dark:hover:border-rose-500', bg: 'hover:bg-rose-50 dark:hover:bg-rose-950/30', badge: 'from-rose-500 to-rose-600' },
};

const SocialProof = () => {
  const { t } = useLang();
  return (
    <section className="zoho-mesh-dots py-12 border-y border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-widest mb-8">
          {t('social.title')}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-3">
          {Object.entries(companyColors).map(([co, colors]) => (
            <div key={co} className={`group relative px-4 py-2 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-all duration-300 ${colors.border} ${colors.bg}`}>
              <span className={`text-xs font-bold tracking-tight transition-colors duration-300 text-slate-500 dark:text-slate-400 ${colors.text}`}>
                {co}
              </span>
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${colors.badge}`} style={{ maskImage: 'linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const featureMeta = [
  { icon: <Brain size={20} />, gradient: 'from-blue-500 to-primary' },
  { icon: <Target size={20} />, gradient: 'from-emerald-500 to-teal-600' },
  { icon: <FileText size={20} />, gradient: 'from-violet-500 to-purple-600' },
  { icon: <BarChart3 size={20} />, gradient: 'from-orange-500 to-amber-600' },
  { icon: <Users size={20} />, gradient: 'from-pink-500 to-rose-600' },
  { icon: <Shield size={20} />, gradient: 'from-slate-500 to-slate-600' },
];

const FeaturesSection = () => {
  const { t } = useLang();
  const [ref, isVisible] = useReveal();
  const items = t('features.items');

  return (
    <section id="features" className="section-features zoho-overlay-shine py-14 md:py-16 relative">
      <div className="relative max-w-7xl mx-auto px-6">
        <div ref={ref} className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="badge-premium mb-3 mx-auto w-fit">{t('features.badge')}</div>
          <h2 className="section-title mb-3">
            {t('features.title1')}{' '}
            <span className="gradient-text">{t('features.title2')}</span>
          </h2>
          <p className="section-subtitle mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureMeta.map((f, i) => {
            const item = items[i] || {};
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="zoho-card group p-6 cursor-default"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {f.icon}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{item.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const stepMeta = [
  { icon: <Upload size={20} /> },
  { icon: <Brain size={20} /> },
  { icon: <Zap size={20} /> },
];

const HowItWorks = () => {
  const { t } = useLang();
  const steps = t('how.steps');

  return (
    <section id="how-it-works" className="section-how zoho-mesh-lines py-14 md:py-16 relative">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="badge-premium mb-3 mx-auto w-fit">{t('how.badge')}</div>
          <h2 className="section-title mb-3">{t('how.title')}</h2>
          <p className="section-subtitle mx-auto">
            {t('how.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 relative">
          <div className="hidden lg:block absolute top-1/2 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 -translate-y-1/2" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              <div className="zoho-card zoho-overlay-shine p-6 text-center relative overflow-visible">
                <div className="absolute -top-2.5 right-3 w-7 h-7 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-[10px] font-bold shadow-md shadow-primary/30">
                  {stepMeta[i] ? i + 1 : i + 1}
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 dark:border-blue-500/20 flex items-center justify-center mx-auto mb-4 text-primary dark:text-blue-400">
                  {(stepMeta[i] || {}).icon}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const tierMetaData = [
  { price: 0, highlighted: false },
  { price: 29, highlighted: true },
  { price: 99, highlighted: false },
];

const PricingSection = () => {
  const { t } = useLang();
  const tierKeys = ['starter', 'professional', 'enterprise'];
  const tierData = t('pricing.tiers');
  const tiers = tierKeys.map((key, i) => ({
    ...tierData[key],
    price: tierMetaData[i].price,
    highlighted: tierMetaData[i].highlighted,
  }));

  return (
    <section id="pricing" className="section-pricing zoho-mesh py-14 md:py-16 relative">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="badge-premium mb-3 mx-auto w-fit">{t('pricing.badge')}</div>
          <h2 className="section-title mb-3">
            {t('pricing.title1')} <span className="gradient-text">{t('pricing.title2')}</span> {t('pricing.title3')}
          </h2>
          <p className="section-subtitle mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
               className={`relative rounded-2xl p-6 flex flex-col ${
                 tier.highlighted
                   ? 'zoho-card-accent scale-[1.02] !border-primary/20 !shadow-blue-xl bg-gradient-to-b from-slate-900 to-slate-950 text-white !overflow-visible'
                   : 'zoho-card bg-white dark:bg-slate-900'
               }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                  <span className="bg-gradient-to-r from-primary to-blue-600 text-white text-[10px] font-bold px-4 py-1 rounded-full shadow-lg shadow-primary/30 uppercase tracking-wide">
                    {t('pricing.mostPopular')}
                  </span>
                </div>
              )}

              <div className="mb-6 mt-1">
                <h3 className={`text-base font-bold mb-1 ${tier.highlighted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {tier.name}
                </h3>
                <p className={`text-xs mb-4 ${tier.highlighted ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                  {tier.desc}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${tier.highlighted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    ${tier.price}
                  </span>
                  <span className={`text-xs ${tier.highlighted ? 'text-slate-400' : 'text-slate-400'}`}>/mo</span>
                </div>
              </div>

              <ul className={`space-y-2.5 flex-grow mb-6 border-t pt-6 ${tier.highlighted ? 'border-slate-700' : 'border-slate-100 dark:border-slate-700'}`}>
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-xs">
                    <CheckCircle2 size={14} className={tier.highlighted ? 'text-primary shrink-0' : 'text-primary dark:text-blue-400 shrink-0'} />
                    <span className={tier.highlighted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/analyze"
                className={`w-full py-3 rounded-xl text-center font-semibold text-xs transition-all duration-300 ${
                  tier.highlighted
                    ? 'animated-gradient text-white shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:scale-[1.02]'
                    : 'btn-primary'
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTABanner = () => {
  const { t } = useLang();
  return (
    <section className="section-cta py-14 md:py-16">
      <div className="absolute inset-0 zoho-mesh" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            {t('cta.title')}
          </h2>
          <p className="text-blue-200 text-base mb-8 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          <Link
            to="/analyze"
            className="btn-primary text-base px-8 py-3.5 group"
          >
            {t('cta.cta')}
            <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const Divider = ({ flip = false }) => (
  <div className="relative h-16 -mt-16 pointer-events-none overflow-hidden">
    <svg
      className="absolute bottom-0 w-full h-16"
      viewBox="0 0 1440 96"
      fill="currentColor"
      preserveAspectRatio="none"
      style={{ transform: flip ? 'scaleY(-1) scaleX(-1)' : 'none' }}
    >
      <path d="M0 64c240 32 480-32 720 0s480 32 720 0v32H0V64z" className="text-slate-50 dark:text-slate-950" />
    </svg>
  </div>
);

const Home = () => (
  <main>
    <Hero />
    <SocialProof />
    <Divider />
    <FeaturesSection />
    <Divider flip />
    <HowItWorks />
    <Testimonials />
    <Divider />
    <PricingSection />
    <FAQ />
    <CTABanner />
  </main>
);

export default Home;
