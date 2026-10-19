import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { ARTIST_INFO } from '../data/portfolioData';

export type NavSectionId = 'home' | 'about' | 'music' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'music', label: 'Music', href: '#music' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    sectionId: NavSectionId
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Artist Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="
            font-serif-display text-xl sm:text-2xl font-semibold tracking-wide
            text-[#F5EEE4] hover:text-[#E8BD79] transition-colors
            whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A36A] rounded-lg
          "
        >
          {ARTIST_INFO.name}
        </a>

        {/* Zone 2: Floating Refined Navigation Container with Pill-Shaped Active Item */}
        <nav
          aria-label="Primary Navigation"
          className="
            hidden md:flex items-center gap-1 p-1.5
            bg-[#151110]/85 backdrop-blur-md
            border border-[#F5EEE4]/12 rounded-full
            shadow-[0_12px_32px_rgba(0,0,0,0.45)]
          "
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A36A] ${
                  isActive
                    ? 'bg-[#F5EEE4] text-[#0B0909] font-semibold shadow-sm'
                    : 'text-[#B9AEA5] hover:text-[#F5EEE4]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Elegant "Explore Music" CTA with Circular Arrow + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#music"
            onClick={(e) => handleLinkClick(e, 'music')}
            className="
              group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5
              bg-[#151110]/90 hover:bg-[#1E1816]
              border border-[#C6A36A]/35 hover:border-[#E8BD79]/60
              rounded-full text-xs font-medium text-[#F5EEE4]
              shadow-[0_8px_24px_rgba(0,0,0,0.4)]
              transition-all duration-200 whitespace-nowrap shrink-0
              focus-visible:outline-2 focus-visible:outline-[#C6A36A]
            "
          >
            <span>Explore Music</span>
            <span
              aria-hidden="true"
              className="
                w-7 h-7 rounded-full bg-[#F5EEE4] text-[#0B0909]
                group-hover:bg-[#E8BD79]
                flex items-center justify-center transition-transform duration-200
                group-hover:translate-x-0.5
              "
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="
              md:hidden w-10 h-10 rounded-full
              bg-[#151110]/90 border border-[#F5EEE4]/15
              flex items-center justify-center text-[#F5EEE4]
              hover:border-[#C6A36A]/50 transition-colors cursor-pointer
              focus-visible:outline-2 focus-visible:outline-[#C6A36A]
            "
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 px-4 sm:px-8">
          <nav
            aria-label="Mobile Primary Navigation"
            className="
              p-3 rounded-3xl bg-[#151110]/95 backdrop-blur-xl
              border border-[#F5EEE4]/15 shadow-2xl
              flex flex-col gap-1.5
            "
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`px-5 py-3 rounded-full text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#F5EEE4] text-[#0B0909] font-semibold'
                      : 'text-[#F5EEE4]/85 hover:bg-[#F5EEE4]/10'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
