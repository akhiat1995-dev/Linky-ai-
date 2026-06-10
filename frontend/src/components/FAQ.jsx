import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLang } from '../context/LangContext';

const FAQ = () => {
  const { t } = useLang();
  const [openIdx, setOpenIdx] = useState(null);
  const faqs = t('faq.items');

  const toggle = (idx) => setOpenIdx(openIdx === idx ? null : idx);

  return (
    <section className="section-pricing zoho-mesh-lines py-14 md:py-16 relative">
      <div className="relative max-w-3xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="badge-premium mb-3 mx-auto w-fit">
            <HelpCircle size={14} />
            {t('faq.badge')}
          </div>
          <h2 className="section-title mb-4">
            {t('faq.title1')} <span className="gradient-text">{t('faq.title2')}</span>
          </h2>
          <p className="section-subtitle mx-auto">
            {t('faq.subtitle')}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
                <div key={i} className="zoho-card !rounded-xl overflow-hidden">
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between gap-3 p-4 text-left transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-900/50"
                >
                  <span className="font-medium text-slate-900 dark:text-white text-sm leading-snug pr-3">{faq.q}</span>
                  <ChevronDown
                    size={15}
                    className={`shrink-0 text-primary dark:text-blue-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-0">
                        <div className="w-full h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 mb-3" />
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
