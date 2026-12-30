import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLocation, useOutlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';
import { CustomCursor } from '../effects/CustomCursor';
import { ScrollProgress } from '../effects/ScrollProgress';

/**
 * Persistent application shell combining global navigation, animated route
 * outlet, scroll-to-top restoration, and global footer.
 */
export function RootLayout() {
  const location = useLocation();
  const outlet = useOutlet();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#080609] text-[#F2F0F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#D71936] focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-[#F2F0F5]"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </AnimatePresence>
      </main>

      <Footer />
      <CustomCursor />
    </div>
  );
}

