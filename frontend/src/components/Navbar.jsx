import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, Menu, X, Sun, Moon, Languages, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../context/LangContext';

const Navbar = ({ isDark, toggleTheme }) => {
  const { t, lang, toggleLang } = useLang();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) setScrollProgress((window.scrollY / docHeight) * 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const navLinks = [
    { label: t('nav.capabilities'), href: isHome ? '#features'    : '/features' },
    { label: t('nav.process'),      href: isHome ? '#how-it-works': '/features' },
    { label: t('nav.features'),     href: '/features' },
    { label: t('nav.pricing'),      href: isHome ? '#pricing'     : '/pricing'  },
  ];

  const isActive = (href) => {
    if (href.startsWith('#')) return false;
    return location.pathname === href;
  };

  const scrollTo = (e, id) => {
    if (!isHome) return;
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-2xl border-b border-slate-200/60 dark:border-slate-800/60 shadow-sm'
          : 'bg-white/70 dark:bg-slate-950/70 backdrop-blur-2xl border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/30 transition-all duration-300 group-hover:scale-105">
            <TrendingUp size={20} className="text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Link<span className="text-primary">Analyst</span>
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return link.href.startsWith('#') ? (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href.slice(1))}
                className={`relative py-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 ${
                  active ? 'text-primary dark:text-blue-400 after:w-full' : 'hover:text-primary dark:hover:text-blue-400 after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className={`relative py-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 ${
                  active ? 'text-primary dark:text-blue-400 after:w-full' : 'hover:text-primary dark:hover:text-blue-400 after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 text-xs font-bold uppercase tracking-wider"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/analyze" className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 text-sm">
            {t('nav.analyze')}
          </Link>
          <Link to="/match" className="hidden sm:inline-flex btn-outline !py-2.5 !px-4 text-sm">
            <Target size={14} /> Match
          </Link>
          <button
            className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-100 dark:bg-slate-800">
        <div className="h-full bg-gradient-to-r from-primary to-blue-500 transition-all duration-150 ease-out" style={{ width: `${scrollProgress}%` }} />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-slate-200/60 dark:border-slate-800/60 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-4 py-5 flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return link.href.startsWith('#') ? (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href.slice(1))}
                    className={`py-3 px-4 rounded-xl text-base font-medium transition-all ${
                      active ? 'text-primary dark:text-blue-400 bg-primary-50 dark:bg-primary-900/20' : 'text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`py-3 px-4 rounded-xl text-base font-medium transition-all ${
                      active ? 'text-primary dark:text-blue-400 bg-primary-50 dark:bg-primary-900/20' : 'text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2 px-4 flex gap-3">
                <Link to="/analyze" className="btn-primary flex-1 justify-center">
                  {t('nav.analyze')}
                </Link>
                <Link to="/match" className="btn-outline flex-1 justify-center">
                  <Target size={14} /> Match
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
