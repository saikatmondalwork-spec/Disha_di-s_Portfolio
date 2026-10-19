import React, { useState } from 'react';
import { ArrowRight, GraduationCap, MapPin, Music } from 'lucide-react';
import { ARTIST_INFO, CONFIRMED_LINKS, MEDIA_ASSETS } from '../data/portfolioData';
import { NavSectionId } from './Navbar';

interface AboutSectionProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-32 bg-[#0B0909] border-t border-[#F5EEE4]/10 overflow-hidden"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -top-40 right-1/4 w-[480px] h-[480px]
          rounded-full bg-[#682C3B]/15 blur-[130px]
        "
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <div
              className="
                relative rounded-[32px] p-3 sm:p-4
                bg-[#151110] border border-[#C6A36A]/25
                shadow-[0_24px_60px_rgba(0,0,0,0.6)]
              "
            >
              <div className="relative aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-[#0B0909]">
                {!portraitError ? (
                  <img
                    src="/assets/aistudio/Melodies_of_Raga_Yaman_5bda863a.png"
                    alt="Portrait of Sanchari Mondal with her tanpura"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                ) : (
                  <img
                    src={MEDIA_ASSETS.heroPoster}
                    alt="Sanchari Mondal holding her tanpura"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                )}

                {/* Subtle Bottom Scrim for Portrait Caption */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B0909]/85 via-[#0B0909]/30 to-transparent"
                />

                <div className="absolute bottom-5 inset-x-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-serif-display text-2xl font-medium text-[#F5EEE4]">
                      {ARTIST_INFO.name}
                    </p>
                    <p className="text-xs text-[#E8BD79] mt-0.5">
                      {ARTIST_INFO.location}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#B9AEA5]">
                    @{ARTIST_INFO.instagramHandle}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Factual Details */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#C6A36A] mb-3">
                ARTIST PROFILE · PERSONAL JOURNEY
              </p>
              <h2
                id="about-heading"
                className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#F5EEE4] leading-[1.08]"
              >
                {ARTIST_INFO.aboutHeading}
              </h2>
            </div>

            {/* Primary Introductory Copy (Proposed website narrative, not a direct quote) */}
            <p className="font-serif-display text-2xl sm:text-3xl font-normal text-[#F5EEE4]/95 leading-relaxed">
              {ARTIST_INFO.aboutIntroCopy}
            </p>

            {/* Secondary Factual Context */}
            <p className="text-sm sm:text-base text-[#B9AEA5] leading-relaxed max-w-2xl">
              {ARTIST_INFO.aboutSecondaryCopy}
            </p>

            {/* Understated Factual Details Panel */}
            <div
              className="
                grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-[28px]
                bg-[#151110]/90 border border-[#F5EEE4]/10
              "
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#C6A36A] font-medium">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>Academic Studies</span>
                </div>
                <p className="font-serif-display text-lg text-[#F5EEE4]">
                  {ARTIST_INFO.education}
                </p>
                <p className="text-xs text-[#B9AEA5]">Currently pursuing studies</p>
              </div>

              <div className="space-y-1.5 sm:border-l sm:border-[#F5EEE4]/10 sm:pl-5">
                <div className="flex items-center gap-2 text-xs text-[#C6A36A] font-medium">
                  <Music className="w-4 h-4 shrink-0" />
                  <span>Musical Focus</span>
                </div>
                <p className="font-serif-display text-lg text-[#F5EEE4]">
                  Indian Classical &amp; Melody
                </p>
                <p className="text-xs text-[#B9AEA5]">Associated with Melody</p>
              </div>

              <div className="space-y-1.5 sm:border-l sm:border-[#F5EEE4]/10 sm:pl-5">
                <div className="flex items-center gap-2 text-xs text-[#C6A36A] font-medium">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Home Base</span>
                </div>
                <p className="font-serif-display text-lg text-[#F5EEE4]">
                  Howrah, West Bengal
                </p>
                <p className="text-xs text-[#B9AEA5]">India</p>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#music"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('music');
                }}
                className="
                  group inline-flex items-center gap-3 pl-6 pr-2 py-2
                  bg-[#151110] hover:bg-[#1E1816]
                  border border-[#C6A36A]/40 hover:border-[#E8BD79]
                  rounded-full text-xs sm:text-sm font-medium text-[#F5EEE4]
                  transition-all duration-200 whitespace-nowrap shrink-0
                  focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                "
              >
                <span>Explore A World of Ragas</span>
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

              <a
                href={CONFIRMED_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2 px-5 py-2.5
                  rounded-full bg-[#F5EEE4]/5 hover:bg-[#F5EEE4]/10
                  border border-[#F5EEE4]/15 hover:border-[#F5EEE4]/30
                  text-xs sm:text-sm font-medium text-[#F5EEE4]
                  transition-colors whitespace-nowrap shrink-0
                  focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                "
              >
                <span>Instagram (@{ARTIST_INFO.instagramHandle})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
