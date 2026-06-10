import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { useLang } from '../context/LangContext';

const tierMeta = [
  { key: 'starter', price: (annual) => 0, highlighted: false },
  { key: 'professional', price: (annual) => annual ? 23 : 29, highlighted: true },
  { key: 'enterprise', price: (annual) => annual ? 79 : 99, highlighted: false },
];

const Pricing = () => {
  const { t } = useLang();
  const [isAnnual, setIsAnnual] = useState(false);
  const tierData = t('pricing.tiers');
  const tiers = tierMeta.map((meta) => ({
    ...tierData[meta.key],
    price: meta.price,
    highlighted: meta.highlighted,
  }));
  const tableRows = t('pricing.table.rows');

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden pt-16 pb-12 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="absolute top-0 left-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none -translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="badge-premium mb-6 mx-auto w-fit">
              <Sparkles size={14} />
              {t('pricingPage.badge')}
            </div>
            <h1 className="section-title mb-4">
              {t('pricingPage.title1')} <span className="gradient-text">{t('pricingPage.title2')}</span> {t('pricingPage.title3')}
            </h1>
            <p className="section-subtitle mx-auto">
              {t('pricingPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex items-center justify-center gap-4 mb-14"
          >
            <span className={`text-sm font-semibold transition-colors duration-300 ${!isAnnual ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>{t('pricing.monthly')}</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2 ${
                isAnnual ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${
                isAnnual ? 'left-8' : 'left-1'
              }`} />
            </button>
            <div className="flex items-center gap-2.5">
              <span className={`text-sm font-semibold transition-colors duration-300 ${isAnnual ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>{t('pricing.annual')}</span>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800 px-2.5 py-1 rounded-full">{t('pricing.save')}</span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl p-6 flex flex-col ${
                  tier.highlighted
                    ? 'zoho-card-accent scale-[1.02] !border-primary/20 !shadow-blue-xl bg-gradient-to-b from-slate-900 to-slate-950 text-white !overflow-visible'
                    : 'zoho-card bg-white dark:bg-slate-900'
                }`}
              >
                {tier.highlighted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
                  >
                    <span className="bg-gradient-to-r from-primary to-blue-600 text-white text-[10px] font-bold px-4 py-1 rounded-full shadow-lg shadow-primary/30 uppercase tracking-wide">
                      {t('pricing.mostPopular')}
                    </span>
                  </motion.div>
                )}

                <div className="mb-6 mt-1">
                  <h3 className={`text-base font-bold mb-1 ${tier.highlighted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {tier.name}
                  </h3>
                  <p className={`text-xs mb-4 ${tier.highlighted ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                    {tier.desc}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold transition-all duration-300 ${tier.highlighted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                      ${tier.price(isAnnual)}
                    </span>
                    <span className={`text-xs ${tier.highlighted ? 'text-slate-400' : 'text-slate-400'}`}>/mo</span>
                  </div>
                  {tier.highlighted && isAnnual && (
                    <p className="text-[10px] text-emerald-400 mt-1.5 font-medium">{t('pricing.billed')} (${tier.price(false) * 12}/year)</p>
                  )}
                </div>

                <ul className={`space-y-2.5 flex-grow border-t pt-6 mb-6 ${tier.highlighted ? 'border-slate-700' : 'border-slate-100 dark:border-slate-700'}`}>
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

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="max-w-6xl mx-auto mt-14"
          >
            <h3 className="text-center text-base font-bold text-slate-900 dark:text-white mb-6">
              {t('pricing.compare')}
            </h3>
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                    <th className="text-left py-3.5 px-5 font-semibold text-slate-500 dark:text-slate-400">{t('pricing.feature')}</th>
                    <th className="text-center py-3.5 px-5 font-semibold text-slate-900 dark:text-white">{t('pricing.tiers.starter.name')}</th>
                    <th className="text-center py-3.5 px-5 font-semibold text-primary dark:text-blue-400 bg-primary-50/50 dark:bg-primary-900/10">{t('pricing.tiers.professional.name')}</th>
                    <th className="text-center py-3.5 px-5 font-semibold text-slate-900 dark:text-white">{t('pricing.tiers.enterprise.name')}</th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map(([feature, starter, pro, ent], i) => (
                    <tr key={feature} className={`border-b border-slate-100 dark:border-slate-800 last:border-0 ${i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/50 dark:bg-slate-900/50'}`}>
                      <td className="py-3 px-5 font-medium text-slate-700 dark:text-slate-300 text-xs">{feature}</td>
                      <td className={`py-3 px-5 text-center text-xs ${starter === '\u2014' ? 'text-slate-300 dark:text-slate-600' : 'text-slate-600 dark:text-slate-400'}`}>{starter}</td>
                      <td className={`py-3 px-5 text-center text-xs font-medium ${pro === '\u2014' ? 'text-slate-300 dark:text-slate-600' : 'text-emerald-600 dark:text-emerald-400'} bg-primary-50/30 dark:bg-primary-900/5`}>{pro}</td>
                      <td className={`py-3 px-5 text-center text-xs font-medium ${ent === '\u2014' ? 'text-slate-300 dark:text-slate-600' : 'text-emerald-600 dark:text-emerald-400'}`}>{ent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-center text-sm text-slate-400 dark:text-slate-500 mt-12"
          >
            {t('pricing.footnote')}
          </motion.p>
        </div>
      </section>
    </main>
  );
};

export default Pricing;
