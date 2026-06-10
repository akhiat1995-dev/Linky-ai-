import { Link } from 'react-router-dom';
import { TrendingUp, Twitter, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';

const Footer = () => {
  const { t } = useLang();
  const sections = [
    {
      title: t('footer.product'),
      links: [
        { label: 'Features', to: '/features' },
        { label: 'Pricing',  to: '/pricing'  },
        { label: 'Analyze',  to: '/analyze'  },
      ],
    },
    {
      title: t('footer.resources'),
      links: [
        { label: t('footer.blog'),   to: '#' },
        { label: t('footer.cases'),  to: '#' },
        { label: t('footer.help'),   to: '#' },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { label: t('footer.about'),   to: '#' },
        { label: t('footer.privacy'), to: '#' },
        { label: t('footer.terms'),   to: '#' },
      ],
    },
  ];

  const socials = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  return (
    <footer className="relative bg-slate-950 text-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-16">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
                <TrendingUp size={20} className="text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Link<span className="text-primary">Analyst</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-xs">
              {t('footer.desc')}
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-800/50 hover:bg-primary/20 text-slate-400 hover:text-primary border border-slate-700/50 hover:border-primary/30 transition-all duration-300 group"
                  aria-label={s.label}
                >
                  <s.icon size={16} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-semibold text-slate-300 mb-6 uppercase tracking-widest">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-400 hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5 group"
                    >
                      {link.label}
                      <ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; 2025 LinkAnalyst. {t('footer.rights')}
          </p>
          <p className="text-sm text-slate-500">
            {t('footer.built')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
