import React, { useState, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Sparkles, Clock, Film } from 'lucide-react';
import { RAGA_COLLECTION, RagaItem } from '../data/portfolioData';

interface RagaDiscoveryProps {
  selectedRagaId: string;
  onSelectRaga: (ragaId: string) => void;
  onViewInHeroVideo: (timestamp: number) => void;
}

export const RagaDiscovery: React.FC<RagaDiscoveryProps> = ({
  selectedRagaId,
  onSelectRaga,
  onViewInHeroVideo,
}) => {
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<'context' | 'structure'>('context');

  const activeRaga: RagaItem =
    RAGA_COLLECTION.find((r) => r.id === selectedRagaId) || RAGA_COLLECTION[0];

  const handleExploreRagaClick = (ragaId: string) => {
    onSelectRaga(ragaId);
    if (detailPanelRef.current) {
      const rect = detailPanelRef.current.getBoundingClientRect();
      if (rect.top < 80 || rect.bottom > window.innerHeight) {
        detailPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  return (
    <section
      id="music"
      aria-labelledby="raga-world-heading"
      className="relative py-24 sm:py-32 bg-[#0B0909] border-t border-[#F5EEE4]/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#C6A36A] mb-3">
              MUSICAL WORLD · CULTURAL TRADITION
            </p>
            <h2
              id="raga-world-heading"
              className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#F5EEE4] leading-[1.08]"
            >
              A World of Ragas
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B9AEA5] max-w-md leading-relaxed">
            Explore the moods, melodies, and traditions that make Indian classical music
            extraordinary.
          </p>
        </div>

        {/* 4 Raga Cards Grid — Inspired by Architectural Reference Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {RAGA_COLLECTION.map((raga, idx) => {
            const isSelected = raga.id === activeRaga.id;
            const indexNumber = `0${idx + 1}`;

            return (
              <article
                key={raga.id}
                onClick={() => handleExploreRagaClick(raga.id)}
                className={`group relative rounded-[28px] p-6 sm:p-8 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#151110] border-2 border-[#C6A36A]/70 shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
                    : 'bg-[#151110]/70 hover:bg-[#151110] border border-[#F5EEE4]/10 hover:border-[#C6A36A]/40'
                }`}
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center flex-wrap gap-2 text-xs text-[#C6A36A]">
                      <span>{raga.prahar}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B9AEA5]">{raga.thaat}</span>
                    </div>
                    <span className="text-xs font-medium text-[#B9AEA5]/70">
                      {indexNumber} / 04
                    </span>
                  </div>

                  {/* Raga Title & Subtitle */}
                  <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#F5EEE4] mb-1.5 group-hover:text-[#E8BD79] transition-colors">
                    {raga.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#E8BD79]/90 mb-4">
                    {raga.subtitle}
                  </p>

                  {/* Concise Description */}
                  <p className="text-sm text-[#B9AEA5] leading-relaxed mb-6">
                    {raga.shortDescription}
                  </p>
                </div>

                {/* Bottom Footer: Traditional Mood + Explore Raga Circular Action Button */}
                <div className="pt-5 border-t border-[#F5EEE4]/10 flex items-center justify-between gap-4">
                  <div className="text-xs text-[#F5EEE4]/80">
                    <span className="text-[#B9AEA5]">Mood: </span>
                    <span>{raga.rasa}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExploreRagaClick(raga.id);
                    }}
                    aria-expanded={isSelected}
                    className={`inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A36A] ${
                      isSelected
                        ? 'bg-[#C6A36A] text-[#0B0909] font-semibold'
                        : 'bg-[#0B0909]/80 text-[#F5EEE4] border border-[#F5EEE4]/15 group-hover:border-[#C6A36A]/50'
                    }`}
                  >
                    <span>{isSelected ? 'Exploring Raga' : 'Explore Raga'}</span>
                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 ${
                        isSelected
                          ? 'bg-[#0B0909] text-[#F5EEE4]'
                          : 'bg-[#F5EEE4]/10 text-[#E8BD79]'
                      }`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Raga Exploration Panel (Updates dynamically when any "Explore Raga" button is clicked) */}
        <div
          ref={detailPanelRef}
          aria-live="polite"
          className="
            rounded-[32px] p-6 sm:p-10
            bg-gradient-to-br from-[#151110] via-[#151110] to-[#682C3B]/20
            border border-[#C6A36A]/35
            shadow-[0_24px_60px_rgba(0,0,0,0.6)]
          "
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Cultural Context & Listening Atmosphere */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E8BD79]">
                  <Compass className="w-4 h-4" />
                  <span>Selected Raga Study · Cultural Context</span>
                </div>

                {/* Interactive Sub-view Switcher */}
                <div className="inline-flex p-1 rounded-full bg-[#0B0909]/80 border border-[#F5EEE4]/10">
                  <button
                    type="button"
                    onClick={() => setActiveTab('context')}
                    className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === 'context'
                        ? 'bg-[#F5EEE4] text-[#0B0909]'
                        : 'text-[#B9AEA5] hover:text-[#F5EEE4]'
                    }`}
                  >
                    Listening Context
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('structure')}
                    className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === 'structure'
                        ? 'bg-[#F5EEE4] text-[#0B0909]'
                        : 'text-[#B9AEA5] hover:text-[#F5EEE4]'
                    }`}
                  >
                    Melodic Contour
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#F5EEE4]">
                  {activeRaga.name} —{' '}
                  <span className="italic font-normal text-[#E8BD79]">
                    {activeRaga.subtitle}
                  </span>
                </h3>
              </div>

              {activeTab === 'context' ? (
                <div className="space-y-4">
                  <p className="text-sm sm:text-base text-[#F5EEE4]/90 leading-relaxed">
                    {activeRaga.detailedContext}
                  </p>
                  <div className="p-4 rounded-2xl bg-[#0B0909]/60 border border-[#F5EEE4]/10">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#C6A36A] mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Traditional Listening Atmosphere</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#B9AEA5] leading-relaxed">
                      {activeRaga.listeningAtmosphere}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-[#B9AEA5] leading-relaxed">
                    In North Indian classical music, each raga unfolds through a specific ascending
                    pathway (<em>Arohana</em>), descending pathway (<em>Avarohana</em>), and
                    identifying melodic phrase (<em>Pakad</em>):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-[#0B0909]/70 border border-[#F5EEE4]/10">
                      <span className="block text-[11px] uppercase tracking-wider text-[#C6A36A] mb-1">
                        Arohana (Ascent)
                      </span>
                      <span className="font-serif-display text-lg text-[#F5EEE4] tracking-wide">
                        {activeRaga.arohana}
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#0B0909]/70 border border-[#F5EEE4]/10">
                      <span className="block text-[11px] uppercase tracking-wider text-[#C6A36A] mb-1">
                        Avarohana (Descent)
                      </span>
                      <span className="font-serif-display text-lg text-[#F5EEE4] tracking-wide">
                        {activeRaga.avarohana}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right 5 Columns: Melodic Summary & Quick Raga Switcher */}
            <div className="lg:col-span-5 p-6 rounded-[24px] bg-[#0B0909]/80 border border-[#F5EEE4]/10 space-y-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#B9AEA5] block mb-1">
                  Characteristic Phrase (Pakad)
                </span>
                <p className="font-serif-display text-2xl text-[#E8BD79]">
                  {activeRaga.signaturePhrase}
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-[#F5EEE4]/10 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#B9AEA5]">Time of Day (Prahar)</span>
                  <span className="text-[#F5EEE4] font-medium text-right">{activeRaga.prahar}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#B9AEA5]">Aesthetic Mood (Rasa)</span>
                  <span className="text-[#F5EEE4] font-medium text-right">{activeRaga.rasa}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#B9AEA5]">Parent Scale (Thaat)</span>
                  <span className="text-[#F5EEE4] font-medium text-right">{activeRaga.thaat}</span>
                </div>
              </div>

              {activeRaga.videoTimestamp !== undefined && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onViewInHeroVideo(activeRaga.videoTimestamp!)}
                    className="
                      w-full group inline-flex items-center justify-between
                      pl-4 pr-2 py-2 rounded-full
                      bg-[#151110] hover:bg-[#C6A36A]
                      text-[#F5EEE4] hover:text-[#0B0909]
                      border border-[#C6A36A]/40
                      text-xs font-medium transition-colors cursor-pointer
                    "
                  >
                    <span className="inline-flex items-center gap-2">
                      <Film className="w-3.5 h-3.5 text-[#E8BD79] group-hover:text-[#0B0909]" />
                      <span>Featured in Hero Visual Canvas ({activeRaga.videoTimestamp.toFixed(1)}s)</span>
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#F5EEE4]/10 group-hover:bg-[#0B0909]/20 flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              )}

              <p className="text-[11px] text-[#B9AEA5]/75 leading-relaxed pt-2 border-t border-[#F5EEE4]/10">
                Presented as an educational and cultural guide to traditional North Indian ragas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
