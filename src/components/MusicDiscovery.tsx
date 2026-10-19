import React, { useState } from 'react';
import { ArrowRight, Sparkles, Compass, BookOpen } from 'lucide-react';
import { DISCOVERY_THEMES, RAGA_COLLECTION } from '../data/portfolioData';

interface MusicDiscoveryProps {
  onSelectRagaAndScroll: (ragaId: string) => void;
}

export const MusicDiscovery: React.FC<MusicDiscoveryProps> = ({
  onSelectRagaAndScroll,
}) => {
  const [activeThemeId, setActiveThemeId] = useState<string>(DISCOVERY_THEMES[0].id);

  const activeTheme =
    DISCOVERY_THEMES.find((t) => t.id === activeThemeId) || DISCOVERY_THEMES[0];

  const relatedRaga =
    RAGA_COLLECTION.find((r) => r.id === activeTheme.relatedRagaId) || RAGA_COLLECTION[0];

  return (
    <section
      aria-labelledby="music-discovery-heading"
      className="relative py-24 sm:py-32 bg-[#151110]/60 border-t border-[#F5EEE4]/10 overflow-hidden"
    >
      {/* Subtle Ambient Accent */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute bottom-0 left-1/3 w-[520px] h-[520px]
          rounded-full bg-[#C6A36A]/8 blur-[140px]
        "
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Top Header + Interactive Theme Selector Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#C6A36A] mb-3">
              CLASSICAL AESTHETICS · MUSICAL DISCOVERY
            </p>
            <h2
              id="music-discovery-heading"
              className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#F5EEE4] leading-[1.08]"
            >
              Listen, Discover, Feel
            </h2>
          </div>

          {/* Interactive Theme Switcher (Pill Container Inspired by Reference Navigation) */}
          <div
            role="tablist"
            aria-label="Explore Indian Classical Musical Themes"
            className="
              inline-flex flex-wrap items-center gap-1.5 p-1.5
              bg-[#0B0909]/90 border border-[#F5EEE4]/12 rounded-full
              self-start lg:self-auto
            "
          >
            {DISCOVERY_THEMES.map((theme) => {
              const isActive = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveThemeId(theme.id)}
                  className={`px-5 py-2 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A36A] ${
                    isActive
                      ? 'bg-[#C6A36A] text-[#0B0909] font-semibold shadow-sm'
                      : 'text-[#B9AEA5] hover:text-[#F5EEE4]'
                  }`}
                >
                  {theme.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Showcase Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Columns: Featured Theme Overview & 3 Pillars */}
          <div
            className="
              lg:col-span-7 rounded-[32px] p-6 sm:p-10
              bg-[#151110] border border-[#F5EEE4]/10
              flex flex-col justify-between gap-8
            "
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#E8BD79]">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{activeTheme.moodTag}</span>
              </div>

              <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#F5EEE4]">
                {activeTheme.title}
              </h3>

              <p className="text-sm sm:text-base text-[#B9AEA5] leading-relaxed">
                {activeTheme.description}
              </p>
            </div>

            {/* 3 Musical Elements Inside the Selected Theme */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#F5EEE4]/10">
              {activeTheme.musicalElements.map((item) => (
                <div
                  key={item.term}
                  className="p-4 rounded-2xl bg-[#0B0909]/70 border border-[#F5EEE4]/8 space-y-1.5"
                >
                  <p className="font-serif-display text-xl font-medium text-[#E8BD79]">
                    {item.term}
                  </p>
                  <p className="text-xs font-medium text-[#F5EEE4]">{item.meaning}</p>
                  <p className="text-xs text-[#B9AEA5] leading-relaxed pt-1">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Curated Companion Raga & Instrument Spotlight */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Companion Raga Spotlight Card */}
            <div
              className="
                flex-1 rounded-[32px] p-6 sm:p-8
                bg-gradient-to-b from-[#151110] to-[#682C3B]/25
                border border-[#C6A36A]/30
                flex flex-col justify-between gap-6
              "
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[#C6A36A]">
                  <span>CURATED LISTENING MOOD</span>
                  <span>{relatedRaga.prahar}</span>
                </div>

                <h3 className="font-serif-display text-3xl text-[#F5EEE4]">
                  {relatedRaga.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#E8BD79]">{relatedRaga.subtitle}</p>

                <p className="text-xs sm:text-sm text-[#B9AEA5] leading-relaxed">
                  {relatedRaga.listeningAtmosphere}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5EEE4]/10 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#B9AEA5]">
                    Characteristic Phrase
                  </span>
                  <span className="font-serif-display text-lg text-[#F5EEE4]">
                    {relatedRaga.signaturePhrase}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectRagaAndScroll(relatedRaga.id)}
                  className="
                    group inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5
                    rounded-full bg-[#F5EEE4] hover:bg-[#E8BD79]
                    text-[#0B0909] text-xs font-semibold
                    transition-colors whitespace-nowrap shrink-0 cursor-pointer
                    focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                  "
                >
                  <span>Study Raga</span>
                  <span className="w-6 h-6 rounded-full bg-[#0B0909] text-[#F5EEE4] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>

            {/* Instrument & Acoustic Heritage Card */}
            <div
              className="
                rounded-[28px] p-6
                bg-[#151110] border border-[#F5EEE4]/10
                flex items-center justify-between gap-4
              "
            >
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A36A]">
                  INSTRUMENTAL HERITAGE
                </p>
                <p className="font-serif-display text-xl text-[#F5EEE4]">
                  The Four-Stringed Tanpura
                </p>
                <p className="text-xs text-[#B9AEA5] leading-relaxed">
                  Tuned to Pancham and Shadja, its resonant gourd sustains the harmonic space
                  behind classical vocal expression.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
