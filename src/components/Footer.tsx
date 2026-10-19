import React from 'react';
import { ARTIST_INFO, CONFIRMED_LINKS } from '../data/portfolioData';
import { NavSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="bg-[#0B0909] border-t border-[#F5EEE4]/10 py-12 px-4 sm:px-8 text-xs text-[#B9AEA5]">
      <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Artist Name & Subtitle */}
        <div className="space-y-1">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="font-serif-display text-2xl font-medium text-[#F5EEE4] hover:text-[#E8BD79] transition-colors"
          >
            {ARTIST_INFO.name}
          </a>
          <p className="text-xs text-[#B9AEA5]">
            {ARTIST_INFO.brandSupportingStatement}
          </p>
        </div>

        {/* Section Links: Home · About · Music · Contact */}
        <nav aria-label="Footer Section Navigation" className="flex flex-wrap items-center gap-6">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="text-[#F5EEE4]/80 hover:text-[#E8BD79] transition-colors whitespace-nowrap"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="text-[#F5EEE4]/80 hover:text-[#E8BD79] transition-colors whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#music"
            onClick={(e) => handleNavClick(e, 'music')}
            className="text-[#F5EEE4]/80 hover:text-[#E8BD79] transition-colors whitespace-nowrap"
          >
            Music
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="text-[#F5EEE4]/80 hover:text-[#E8BD79] transition-colors whitespace-nowrap"
          >
            Contact
          </a>
        </nav>

        {/* Confirmed Contact Links: Instagram · Facebook · Email */}
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={CONFIRMED_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C6A36A] hover:text-[#E8BD79] transition-colors whitespace-nowrap"
          >
            Instagram
          </a>
          <a
            href={CONFIRMED_LINKS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C6A36A] hover:text-[#E8BD79] transition-colors whitespace-nowrap"
          >
            Facebook
          </a>
          <a
            href={CONFIRMED_LINKS.mailto}
            className="text-[#C6A36A] hover:text-[#E8BD79] transition-colors whitespace-nowrap"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};
