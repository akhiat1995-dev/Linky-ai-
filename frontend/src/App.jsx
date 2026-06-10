import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ToastProvider } from './context/ToastContext';
import { LangProvider } from './context/LangContext';
import Home from './pages/Home';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import AnalysisPage from './pages/AnalysisPage';
import MatchPage from './pages/MatchPage';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const PageWrap = ({ children }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={{ duration: 0.3, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('linky-theme');
    if (saved !== null) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('linky-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 flex flex-col">
      <LangProvider>
      <ToastProvider>
        <Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
        <main className="flex-1 w-full">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/"        element={<PageWrap><Home /></PageWrap>} />
              <Route path="/features" element={<PageWrap><Features /></PageWrap>} />
              <Route path="/pricing"  element={<PageWrap><Pricing /></PageWrap>} />
              <Route path="/analyze"  element={<PageWrap><AnalysisPage /></PageWrap>} />
              <Route path="/match"    element={<PageWrap><MatchPage /></PageWrap>} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        <ScrollToTop />
      </ToastProvider>
      </LangProvider>
    </div>
  );
};

export default App;
