import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Volume2,
  VolumeX,
  Pause,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import { ARTIST_INFO, MEDIA_ASSETS } from '../data/portfolioData';
import { NavSectionId } from './Navbar';

interface HeroProps {
  onNavigate: (sectionId: NavSectionId) => void;
  reducedMotion: boolean;
  externalSeekTime?: { time: number; timestamp: number } | null;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigate,
  reducedMotion,
  externalSeekTime,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(!reducedMotion);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const [isCursorScrubActive, setIsCursorScrubActive] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(10.0);

  // Sync reducedMotion preference with video playback
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (reducedMotion) {
      video.pause();
      setIsPlaying(false);
    } else if (!isCursorScrubActive) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [reducedMotion, videoFailed, isCursorScrubActive]);

  // Respond when a Raga card requests jumping to a timestamp in the hero video
  useEffect(() => {
    if (!externalSeekTime) return;
    const video = videoRef.current;
    if (!video || videoFailed) return;
    const clamped = Math.max(0.01, Math.min(duration - 0.05, externalSeekTime.time));
    video.currentTime = clamped;
    setCurrentTime(clamped);
  }, [externalSeekTime, duration, videoFailed]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    setIsCursorScrubActive(false);

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      setIsCursorScrubActive(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleToggleCursorScrub = () => {
    const video = videoRef.current;
    const nextMode = !isCursorScrubActive;
    setIsCursorScrubActive(nextMode);
    if (video && !videoFailed) {
      if (nextMode) {
        video.pause();
        setIsPlaying(false);
      } else if (!reducedMotion) {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isCursorScrubActive || videoFailed) return;
    const video = videoRef.current;
    if (!video || video.readyState < 1 || video.seeking) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const pad = rect.width * 0.05;
    const usable = Math.max(1, rect.width - pad * 2);
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left - pad) / usable));
    const target = Math.max(0.01, Math.min(duration - 0.04, ratio * duration));
    if (Math.abs(video.currentTime - target) > 0.03) {
      video.currentTime = target;
      setCurrentTime(target);
    }
  };

  return (
    <section
      id="home"
      onPointerMove={handleStagePointerMove}
      aria-label="Hero — Sanchari Mondal Indian Classical Music Portfolio"
      className={`relative min-h-screen w-full overflow-hidden bg-[#0B0909] flex flex-col justify-between pt-28 pb-8 sm:pb-12 ${
        isCursorScrubActive ? 'cursor-ew-resize' : ''
      }`}
    >
      {/* Background Layer: Supplied Video with Poster & Graceful Portrait Fallback */}
      <div className="absolute inset-0 z-0 bg-[#0B0909]">
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={MEDIA_ASSETS.heroVideo}
            poster={MEDIA_ASSETS.heroPoster}
            autoPlay={!reducedMotion}
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              const vid = e.currentTarget;
              if (Number.isFinite(vid.duration) && vid.duration > 0) {
                setDuration(vid.duration);
              }
            }}
            onTimeUpdate={(e) => {
              setCurrentTime(e.currentTarget.currentTime);
            }}
            onError={() => {
              setVideoFailed(true);
            }}
            className="w-full h-full object-cover object-[center_20%] scale-[1.01] transition-opacity duration-700"
          />
        ) : (
          <img
            src={MEDIA_ASSETS.heroPoster}
            alt="Sanchari Mondal holding a tanpura in a warm candlelit room"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[center_20%]"
          />
        )}

        {/* Restrained Dark Overlays for Text Legibility while Preserving Singer's Face & Tanpura */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0 pointer-events-none
            bg-gradient-to-r from-[#0B0909]/90 via-[#0B0909]/35 to-[#0B0909]/55
          "
        />
        <div
          aria-hidden="true"
          className="
            absolute inset-0 pointer-events-none
            bg-gradient-to-t from-[#0B0909] via-transparent to-[#0B0909]/60
          "
        />
      </div>

      {/* Main Hero Content Container */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-8 my-auto py-10 sm:py-16">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#E8BD79] mb-4">
            {ARTIST_INFO.heroEyebrow}
          </p>

          {/* Headline — Inspired by Reference Typography Hierarchy */}
          <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.04] text-[#F5EEE4] mb-6">
            <span className="block">{ARTIST_INFO.heroHeadlineLine1}</span>
            <span className="block italic font-normal text-[#E8BD79]">
              {ARTIST_INFO.heroHeadlineLine2}
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-sm sm:text-base text-[#F5EEE4]/85 leading-relaxed max-w-md mb-8">
            {ARTIST_INFO.heroSupportingText}
          </p>

          {/* Primary & Secondary Buttons (Pill-shaped with circular icon badges) */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Primary Button: Meet Sanchari -> Scrolls to #about */}
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="
                group inline-flex items-center gap-3.5 pl-6 pr-2 py-2
                bg-[#151110]/95 hover:bg-[#1F1817]
                border border-[#C6A36A]/45 hover:border-[#E8BD79]
                rounded-full text-xs sm:text-sm font-medium text-[#F5EEE4]
                shadow-[0_14px_34px_rgba(0,0,0,0.55)]
                transition-all duration-200 whitespace-nowrap shrink-0
                focus-visible:outline-2 focus-visible:outline-[#C6A36A]
              "
            >
              <span>Meet Sanchari</span>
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

            {/* Secondary Button: Let's Connect -> Scrolls to #contact */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="
                group inline-flex items-center gap-3 pl-2 pr-5 py-2
                bg-[#F5EEE4]/10 hover:bg-[#F5EEE4]/15 backdrop-blur-md
                border border-[#F5EEE4]/20 hover:border-[#F5EEE4]/40
                rounded-full text-xs sm:text-sm font-medium text-[#F5EEE4]
                transition-all duration-200 whitespace-nowrap shrink-0
                focus-visible:outline-2 focus-visible:outline-[#C6A36A]
              "
            >
              <span
                aria-hidden="true"
                className="
                  w-8 h-8 rounded-full border border-[#F5EEE4]/30
                  bg-[#151110]/70 text-[#E8BD79]
                  flex items-center justify-center transition-transform duration-200
                  group-hover:scale-105
                "
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Panels — Translated from Architectural Design Reference */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          {/* Bottom-Left Editorial Panel: Artist Identity & Supporting Statement */}
          <div
            className="
              lg:col-span-7 p-5 sm:p-6 rounded-[28px]
              bg-[#151110]/85 backdrop-blur-md
              border border-[#F5EEE4]/12
              shadow-[0_20px_50px_rgba(0,0,0,0.5)]
              flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5
            "
          >
            <div className="space-y-1.5 max-w-lg">
              <div className="flex items-center flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C6A36A]">
                <span>{ARTIST_INFO.name}</span>
                <span aria-hidden="true">·</span>
                <span>{ARTIST_INFO.education}</span>
              </div>
              <p className="font-serif-display text-xl sm:text-2xl text-[#F5EEE4] leading-snug">
                “{ARTIST_INFO.brandSupportingStatement}”
              </p>
            </div>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              aria-label="Read more about Sanchari Mondal"
              className="
                group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full
                bg-[#F5EEE4]/10 hover:bg-[#C6A36A] text-[#F5EEE4] hover:text-[#0B0909]
                border border-[#F5EEE4]/15 hover:border-[#C6A36A]
                text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0
                focus-visible:outline-2 focus-visible:outline-[#C6A36A]
              "
            >
              <span>Artist Profile</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Bottom-Right Interactive Atmosphere & Video Control Panel */}
          <div
            className="
              lg:col-span-5 p-5 sm:p-6 rounded-[28px]
              bg-[#151110]/85 backdrop-blur-md
              border border-[#F5EEE4]/12
              shadow-[0_20px_50px_rgba(0,0,0,0.5)]
              flex flex-col justify-between gap-4
            "
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B9AEA5]">
                  Cinematic Canvas · {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#F5EEE4] mt-0.5">
                  {isCursorScrubActive
                    ? 'Cursor Scrub Active — Move pointer horizontally'
                    : 'Tanpura & Classical Raga Visual Atmosphere'}
                </p>
              </div>

              {/* Circular Control Buttons */}
              {!videoFailed && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
                    title={isPlaying ? 'Pause video' : 'Play video'}
                    className="
                      w-9 h-9 rounded-full bg-[#0B0909]/80 hover:bg-[#C6A36A]
                      text-[#F5EEE4] hover:text-[#0B0909]
                      border border-[#F5EEE4]/15
                      flex items-center justify-center transition-colors cursor-pointer
                      focus-visible:outline-2 focus-visible:outline-[#C6A36A]
                    "
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleCursorScrub}
                    aria-pressed={isCursorScrubActive}
                    aria-label="Toggle interactive cursor video scrubbing"
                    title="Toggle interactive cursor video scrubbing"
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A36A] ${
                      isCursorScrubActive
                        ? 'bg-[#C6A36A] text-[#0B0909] border-[#C6A36A]'
                        : 'bg-[#0B0909]/80 text-[#F5EEE4] border-[#F5EEE4]/15 hover:border-[#C6A36A]/60'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute ambient tanpura audio' : 'Mute ambient audio'}
                    title={isMuted ? 'Unmute ambient tanpura audio' : 'Mute ambient audio'}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A36A] ${
                      !isMuted
                        ? 'bg-[#C6A36A] text-[#0B0909] border-[#C6A36A]'
                        : 'bg-[#0B0909]/80 text-[#F5EEE4] border-[#F5EEE4]/15 hover:border-[#C6A36A]/60'
                    }`}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>

            {/* Interactive Timeline Scrub Track */}
            {!videoFailed && (
              <div
                role="slider"
                aria-label="Scrub hero background video timeline"
                aria-valuemin={0}
                aria-valuemax={Number(duration.toFixed(1))}
                aria-valuenow={Number(currentTime.toFixed(1))}
                tabIndex={0}
                onKeyDown={(e) => {
                  const video = videoRef.current;
                  if (!video) return;
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    video.currentTime = Math.min(duration - 0.05, video.currentTime + 0.5);
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    video.currentTime = Math.max(0, video.currentTime - 0.5);
                  }
                }}
                onClick={(e) => {
                  const video = videoRef.current;
                  if (!video) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  const nextTime = ratio * duration;
                  video.currentTime = nextTime;
                  setCurrentTime(nextTime);
                }}
                className="w-full h-2 rounded-full bg-[#F5EEE4]/15 overflow-hidden cursor-pointer relative group"
              >
                <div
                  style={{
                    transform: `scaleX(${duration > 0 ? Math.min(1, currentTime / duration) : 0})`,
                  }}
                  className="h-full w-full origin-left bg-[#C6A36A] group-hover:bg-[#E8BD79] transition-transform duration-100"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
