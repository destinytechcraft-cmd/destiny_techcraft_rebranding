import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ARCHITECTURAL_EASE } from './components/MotionPrimitives';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import { PageRoute, ROUTES, resolveRouteFromPath } from './types/navigation';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const activeMeta = ROUTES.find((item) => item.route === currentRoute);
    if (activeMeta) {
      document.title = activeMeta.title;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRouteFromPath(window.location.pathname));
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((route: PageRoute) => {
    const targetMeta = ROUTES.find((item) => item.route === route);
    const nextUrl = targetMeta ? targetMeta.path : '/';

    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setCurrentRoute(route);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentRoute}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
          className="flex-1 flex flex-col"
        >
          {currentRoute === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentRoute === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {currentRoute === 'services' && <ServicesPage />}
          {currentRoute === 'process' && <ProcessPage onNavigate={handleNavigate} />}
          {currentRoute === 'contact' && <ContactPage />}
        </motion.div>
      </AnimatePresence>

      <Footer />
    </div>
  );
}
