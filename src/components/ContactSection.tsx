import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Check, Copy } from 'lucide-react';
import { ARTIST_INFO, CONFIRMED_LINKS } from '../data/portfolioData';
import { NavSectionId } from './Navbar';

interface ContactSectionProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CONFIRMED_LINKS.email).then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
      });
    }
  };

  return (
    <>
      {/* SECTION SIX — CONNECT */}
      <section
        id="contact"
        aria-labelledby="connect-heading"
        className="relative py-24 sm:py-32 bg-[#151110]/70 border-t border-[#F5EEE4]/10"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#C6A36A] mb-3">
                CONNECT · SOCIAL &amp; DIRECT CONTACT
              </p>
              <h2
                id="connect-heading"
                className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#F5EEE4] leading-[1.08]"
              >
                Let&apos;s Stay Connected
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#B9AEA5] max-w-md leading-relaxed">
              Follow the musical journey and stay connected.
            </p>
          </div>

          {/* 3 Confirmed Destination Cards (Instagram, Facebook, Email) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Instagram Card */}
            <a
              href={CONFIRMED_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Sanchari Mondal on Instagram (@petrichor_4226)"
              className="
                group rounded-[28px] p-7 sm:p-8
                bg-[#151110] hover:bg-[#1B1514]
                border border-[#F5EEE4]/10 hover:border-[#C6A36A]/50
                transition-all duration-300 flex flex-col justify-between gap-8
                focus-visible:outline-2 focus-visible:outline-[#C6A36A]
              "
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="
                    w-12 h-12 rounded-2xl bg-[#0B0909] border border-[#F5EEE4]/10
                    text-[#E8BD79] flex items-center justify-center
                  "
                >
                  <InstagramIcon className="w-5 h-5" />
                </span>
                <span
                  aria-hidden="true"
                  className="
                    w-9 h-9 rounded-full bg-[#F5EEE4]/10 group-hover:bg-[#C6A36A]
                    text-[#F5EEE4] group-hover:text-[#0B0909]
                    flex items-center justify-center transition-all duration-200
                    group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                  "
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A36A]">
                  Instagram
                </p>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#F5EEE4]">
                  @{ARTIST_INFO.instagramHandle}
                </h3>
                <p className="text-xs text-[#B9AEA5] pt-1">
                  Updates, musical reflections &amp; moments
                </p>
              </div>
            </a>

            {/* 2. Facebook Card */}
            <a
              href={CONFIRMED_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Sanchari Mondal on Facebook"
              className="
                group rounded-[28px] p-7 sm:p-8
                bg-[#151110] hover:bg-[#1B1514]
                border border-[#F5EEE4]/10 hover:border-[#C6A36A]/50
                transition-all duration-300 flex flex-col justify-between gap-8
                focus-visible:outline-2 focus-visible:outline-[#C6A36A]
              "
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="
                    w-12 h-12 rounded-2xl bg-[#0B0909] border border-[#F5EEE4]/10
                    text-[#E8BD79] flex items-center justify-center
                  "
                >
                  <FacebookIcon className="w-5 h-5" />
                </span>
                <span
                  aria-hidden="true"
                  className="
                    w-9 h-9 rounded-full bg-[#F5EEE4]/10 group-hover:bg-[#C6A36A]
                    text-[#F5EEE4] group-hover:text-[#0B0909]
                    flex items-center justify-center transition-all duration-200
                    group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                  "
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A36A]">
                  Facebook
                </p>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#F5EEE4]">
                  {ARTIST_INFO.name}
                </h3>
                <p className="text-xs text-[#B9AEA5] pt-1">
                  Community updates &amp; personal profile
                </p>
              </div>
            </a>

            {/* 3. Email Card */}
            <div
              className="
                group rounded-[28px] p-7 sm:p-8
                bg-[#151110] hover:bg-[#1B1514]
                border border-[#F5EEE4]/10 hover:border-[#C6A36A]/50
                transition-all duration-300 flex flex-col justify-between gap-8
              "
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="
                    w-12 h-12 rounded-2xl bg-[#0B0909] border border-[#F5EEE4]/10
                    text-[#E8BD79] flex items-center justify-center
                  "
                >
                  <Mail className="w-5 h-5" />
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                    title="Copy email address"
                    className="
                      inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
                      bg-[#0B0909] hover:bg-[#F5EEE4]/15
                      border border-[#F5EEE4]/15 text-xs text-[#B9AEA5] hover:text-[#F5EEE4]
                      transition-colors cursor-pointer
                      focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                    "
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E8BD79]" />
                        <span className="text-[#E8BD79]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={CONFIRMED_LINKS.mailto}
                    aria-label={`Send an email to ${CONFIRMED_LINKS.email}`}
                    className="
                      w-9 h-9 rounded-full bg-[#F5EEE4]/10 hover:bg-[#C6A36A]
                      text-[#F5EEE4] hover:text-[#0B0909]
                      flex items-center justify-center transition-all duration-200
                      focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                    "
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A36A]">
                  Direct Email
                </p>
                <a
                  href={CONFIRMED_LINKS.mailto}
                  className="
                    block font-serif-display text-2xl sm:text-3xl font-medium
                    text-[#F5EEE4] hover:text-[#E8BD79] transition-colors break-all
                    focus-visible:outline-2 focus-visible:outline-[#C6A36A] rounded
                  "
                >
                  {CONFIRMED_LINKS.email}
                </a>
                <p className="text-xs text-[#B9AEA5] pt-1">
                  Click to open your mail application
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION SEVEN — CLOSING CTA */}
      <section
        aria-labelledby="closing-cta-heading"
        className="relative py-24 sm:py-32 bg-[#0B0909] border-t border-[#F5EEE4]/10 overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div
            className="
              relative rounded-[36px] px-6 py-16 sm:px-14 sm:py-20
              bg-gradient-to-br from-[#151110] via-[#151110] to-[#682C3B]/30
              border border-[#C6A36A]/35
              shadow-[0_28px_70px_rgba(0,0,0,0.65)]
              text-center overflow-hidden
            "
          >
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase text-[#C6A36A]">
                {ARTIST_INFO.name.toUpperCase()} · CLASSICAL MUSIC PORTFOLIO
              </p>

              <h2
                id="closing-cta-heading"
                className="font-serif-display text-4xl sm:text-6xl font-medium tracking-tight text-[#F5EEE4] leading-[1.06]"
              >
                Let the Music Speak.
              </h2>

              <p className="text-sm sm:text-base text-[#B9AEA5] leading-relaxed max-w-lg mx-auto">
                Explore the beauty and emotional depth of Indian classical music.
              </p>

              {/* Closing CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                {/* Primary Button: Explore Music -> Scrolls to #music */}
                <a
                  href="#music"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('music');
                  }}
                  className="
                    group inline-flex items-center gap-3.5 pl-6 pr-2 py-2
                    bg-[#0B0909] hover:bg-[#1E1816]
                    border border-[#C6A36A]/50 hover:border-[#E8BD79]
                    rounded-full text-xs sm:text-sm font-medium text-[#F5EEE4]
                    transition-all duration-200 whitespace-nowrap shrink-0
                    focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                  "
                >
                  <span>Explore Music</span>
                  <span
                    aria-hidden="true"
                    className="
                      w-8 h-8 rounded-full bg-[#C6A36A] text-[#0B0909]
                      group-hover:bg-[#E8BD79]
                      flex items-center justify-center transition-transform duration-200
                      group-hover:translate-x-0.5
                    "
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>

                {/* Secondary Button: Follow on Instagram -> Opens confirmed Instagram profile */}
                <a
                  href={CONFIRMED_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group inline-flex items-center gap-3 pl-5 pr-2 py-2
                    bg-[#F5EEE4]/10 hover:bg-[#F5EEE4]/15
                    border border-[#F5EEE4]/20 hover:border-[#F5EEE4]/40
                    rounded-full text-xs sm:text-sm font-medium text-[#F5EEE4]
                    transition-all duration-200 whitespace-nowrap shrink-0
                    focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                  "
                >
                  <span>Follow on Instagram</span>
                  <span
                    aria-hidden="true"
                    className="
                      w-8 h-8 rounded-full bg-[#151110]/80 text-[#E8BD79]
                      flex items-center justify-center transition-transform duration-200
                      group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                    "
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
