import React, { useEffect, useState, useCallback } from 'react';
import { Navbar, NavSectionId } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Detect system prefers-reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Scroll-responsive navigation active pill tracking
  useEffect(() => {
    const sectionIds: NavSectionId[] = ['home', 'about', 'contact'];

    const handleScroll = () => {
      const viewportMid = window.scrollY + window.innerHeight * 0.35;
      let current: NavSectionId = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportMid) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = useCallback(
    (sectionId: NavSectionId) => {
      setActiveSection(sectionId);
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="min-h-screen bg-[#0B0909] text-[#F5EEE4] flex flex-col">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {/* Section One — Cinematic Hero */}
        <Hero
          onNavigate={handleNavigate}
          reducedMotion={reducedMotion}
        />

        {/* Section Two — About Sanchari */}
        <AboutSection onNavigate={handleNavigate} />

        {/* Section Three — Connect */}
        <ContactSection onNavigate={handleNavigate} />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
