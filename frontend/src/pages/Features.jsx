import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Target, FileText, BarChart3, Users, Shield, Zap, Star, ArrowRight, Sparkles } from 'lucide-react';
import { useLang } from '../context/LangContext';

const featureMeta = [
  { icon: <Brain size={22} />, gradient: 'from-blue-500 to-primary' },
  { icon: <Target size={22} />, gradient: 'from-emerald-500 to-teal-600' },
  { icon: <FileText size={22} />, gradient: 'from-violet-500 to-purple-600' },
  { icon: <BarChart3 size={22} />, gradient: 'from-orange-500 to-amber-600' },
  { icon: <Users size={22} />, gradient: 'from-pink-500 to-rose-600' },
  { icon: <Shield size={22} />, gradient: 'from-slate-500 to-slate-600' },
  { icon: <Zap size={22} />, gradient: 'from-yellow-500 to-amber-600' },
  { icon: <Star size={22} />, gradient: 'from-rose-500 to-pink-600' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Features = () => {
  const { t } = useLang();
  const items = t('featuresPage.items');

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden pt-16 pb-12 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/4" />

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="badge-premium mb-6 mx-auto w-fit">
              <Sparkles size={14} />
              {t('featuresPage.badge')}
            </div>
            <h1 className="section-title mb-4">
              {t('featuresPage.title1')}{' '}
              <span className="gradient-text">{t('featuresPage.title2')}</span>
            </h1>
            <p className="section-subtitle mx-auto">
              {t('featuresPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featureMeta.map((f, i) => {
              const item = items[i] || {};
              return (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  transition={{ delay: i * 0.03 }}
                  className="zoho-card group p-7 cursor-default"
                >
                  <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {f.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-blue-700 p-10 md:p-14 shadow-2xl shadow-primary/25"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
            <div className="relative text-center">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-2">{t('featuresPage.ctaTitle')}</h2>
              <p className="text-blue-200 mb-6 max-w-lg mx-auto text-sm">{t('featuresPage.ctaSub')}</p>
              <Link
                to="/analyze"
                className="btn-primary text-sm px-8 py-3.5 group"
              >
                {t('featuresPage.cta')}
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Features;
