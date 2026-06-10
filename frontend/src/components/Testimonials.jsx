import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLang } from '../context/LangContext';

const itemColors = ['from-blue-500 to-primary', 'from-emerald-500 to-teal-600', 'from-violet-500 to-purple-600'];

const Testimonials = () => {
  const { t } = useLang();
  const items = t('testimonials.items');

  return (
    <section className="section-how zoho-mesh-dots py-14 md:py-16 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="badge-premium mb-3 mx-auto w-fit">{t('testimonials.badge')}</div>
          <h2 className="section-title mb-4">
            {t('testimonials.title1')} <span className="gradient-text">{t('testimonials.title2')}</span>
          </h2>
          <p className="section-subtitle mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const initials = item.name.split(' ').map(w => w[0]).join('');
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="zoho-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${itemColors[i]} flex items-center justify-center text-white text-sm font-bold shadow-md shrink-0`}>
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">{item.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.role}</p>
                  </div>
                </div>
                <Quote size={16} className="text-primary/20 dark:text-blue-500/20 mb-2" />
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-4 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={13} className={j < (item.rating || 5) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-slate-700'} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
