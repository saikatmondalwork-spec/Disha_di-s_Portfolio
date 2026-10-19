import React from 'react';
import { STORYTELLING_PILLARS } from '../data/portfolioData';

export const ArtisticExpression: React.FC = () => {
  return (
    <section
      aria-labelledby="artistic-expression-heading"
      className="relative py-28 sm:py-36 bg-[#0B0909] border-t border-[#F5EEE4]/10 overflow-hidden"
    >
      {/* Warm Deep Maroon & Soft Amber Ambient Glows */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[680px] h-[360px] rounded-full
          bg-gradient-to-r from-[#682C3B]/25 via-[#C6A36A]/10 to-[#682C3B]/20
          blur-[130px]
        "
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Centered Editorial Statement with Generous Negative Space */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          {/* Subtle Ornamental Divider */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-4 mb-6 text-[#C6A36A]"
          >
            <span className="w-12 h-px bg-[#C6A36A]/40" />
            <span className="text-xs tracking-[0.28em] uppercase font-medium text-[#E8BD79]">
              ARTISTIC EXPRESSION
            </span>
            <span className="w-12 h-px bg-[#C6A36A]/40" />
          </div>

          <h2
            id="artistic-expression-heading"
            className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#F5EEE4] leading-[1.08] mb-6"
          >
            Every Note Tells a Story
          </h2>

          <p className="font-serif-display text-xl sm:text-2xl italic text-[#E8BD79]/90 leading-relaxed mb-6">
            “In the stillness between two notes lies the entire emotional universe of a raga.”
          </p>

          <p className="text-sm sm:text-base text-[#B9AEA5] leading-relaxed max-w-2xl mx-auto">
            Indian classical music is an intimate conversation between tradition and the present
            moment. Guided by the steady pulse of the tanpura, melody unfolds gradually—inviting
            both singer and listener into a space of reflection, warmth, and shared human emotion.
          </p>
        </div>

        {/* Three Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORYTELLING_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="
                relative rounded-[28px] p-7 sm:p-8
                bg-gradient-to-b from-[#151110]/90 to-[#0B0909]
                border border-[#F5EEE4]/10 hover:border-[#C6A36A]/40
                transition-colors flex flex-col justify-between gap-6
              "
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#682C3B]/50 pb-4">
                <span className="font-serif-display text-2xl text-[#E8BD79]">
                  {pillar.index}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#682C3B]" aria-hidden="true" />
              </div>

              <div className="space-y-3">
                <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#F5EEE4]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#B9AEA5] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
