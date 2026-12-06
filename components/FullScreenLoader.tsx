'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';
import dubaiSkylineImg from '@/src/assets/images/dubai_skyline_twilight_1796396763260.jpg';
import { cn } from '@/lib/utils';

export const DEFAULT_LOADING_MESSAGES = [
  'Exploring exceptional properties...',
  "Discovering Dubai's finest addresses...",
  'Preparing your property experience...',
  'Curating private residences...',
] as const;

export interface FullScreenLoaderProps {
  /** Controls whether the loader is currently active and visible. Defaults to true. */
  isLoading?: boolean;
  /** Sequence of loading messages cycled smoothly beneath the gold ring. */
  messages?: readonly string[];
  /** Interval in milliseconds between loading message transitions. Defaults to 2600. */
  messageIntervalMs?: number;
  /**
   * Optional real progress percentage (0-100). When omitted, renders an
   * indeterminate champagne-gold loading animation instead of fake percentages.
   */
  progress?: number;
  /** Primary brand wordmark. Defaults to "AURELIA". */
  brandName?: string;
  /** Brand tagline displayed beneath the wordmark. Defaults to "Discover Exceptional Living". */
  tagline?: string;
  /** Top micro-label above the brand centerpiece. Defaults to "DUBAI • PRIVATE RESIDENCES". */
  locationLabel?: string;
  /** Bottom tagline below the progress indicator. Defaults to "FIND YOUR PLACE. LIVE YOUR STORY.". */
  footerTagline?: string;
  /** Background skyline image source. */
  backgroundImageSrc?: string | StaticImageData;
  /** Accessible alt text for the background image. */
  backgroundImageAlt?: string;
  /** Accessible status label announced to assistive technologies. */
  ariaLabel?: string;
  /** Optional callback triggered once the fade-out transition finishes after isLoading becomes false. */
  onExitComplete?: () => void;
  /** Optional className overrides for the full-screen container. */
  className?: string;
}

export function FullScreenLoader({
  isLoading = true,
  messages = DEFAULT_LOADING_MESSAGES,
  messageIntervalMs = 2600,
  progress,
  brandName = 'AURELIA',
  tagline = 'Discover Exceptional Living',
  locationLabel = 'DUBAI • PRIVATE RESIDENCES',
  footerTagline = 'FIND YOUR PLACE. LIVE YOUR STORY.',
  backgroundImageSrc = dubaiSkylineImg,
  backgroundImageAlt = 'Downtown Dubai skyline featuring Burj Khalifa at twilight',
  ariaLabel = 'Loading Aurelia Estates experience',
  onExitComplete,
  className,
}: FullScreenLoaderProps) {
  const activeMessages =
    messages.length > 0 ? messages : DEFAULT_LOADING_MESSAGES;
  const messageCount = activeMessages.length;

  const [messageIndex, setMessageIndex] = useState(0);
  const [isMessageVisible, setIsMessageVisible] = useState(true);
  const [imageError, setImageError] = useState(false);

  // Lock page scrolling while the full-screen loader is active.
  useEffect(() => {
    if (!isLoading) return;

    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [isLoading]);

  // Smoothly cross-fade through loading messages while active.
  useEffect(() => {
    if (!isLoading || messageCount <= 1) return;

    let fadeTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      setIsMessageVisible(false);
      fadeTimer = setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % messageCount);
        setIsMessageVisible(true);
      }, 280);
    }, messageIntervalMs);

    return () => {
      clearInterval(interval);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, [isLoading, messageCount, messageIntervalMs]);

  const safeIndex = messageIndex % messageCount;
  const currentMessage = activeMessages[safeIndex];

  const hasDeterminateProgress =
    typeof progress === 'number' && Number.isFinite(progress);
  const clampedProgress = hasDeterminateProgress
    ? Math.min(100, Math.max(0, progress))
    : 0;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={isLoading}
      aria-hidden={!isLoading}
      aria-label={ariaLabel}
      onTransitionEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          !isLoading &&
          onExitComplete
        ) {
          onExitComplete();
        }
      }}
      className={cn(
        'fixed inset-0 z-50 w-screen h-[100dvh] min-h-screen flex flex-col items-center justify-between px-6 py-10 sm:py-12 md:py-16 overflow-hidden select-none bg-primary-deep text-on-primary transition-[opacity,visibility] duration-300 ease-[cubic-bezier(0.2,0,0,1)]',
        isLoading
          ? 'opacity-100 visible pointer-events-auto'
          : 'opacity-0 invisible pointer-events-none',
        className
      )}
    >
      {/* Fallback architectural midnight backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1D2F57_0%,#14213D_45%,#0D1B36_100%)]"
      />

      {/* Full-Screen Dubai Skyline Background */}
      {!imageError && (
        <Image
          src={backgroundImageSrc}
          alt={backgroundImageAlt}
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="object-cover object-center"
        />
      )}

      {/* Subtle Deep Navy & Midnight Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-primary-deep/90 via-primary/80 to-primary-deep/95"
      />

      {/* Top Region Label */}
      <div className="relative z-10 w-full flex justify-center">
        <span className="font-label text-xs leading-4 font-semibold uppercase text-accent-tint/80 tracking-[0.14em] text-center">
          {locationLabel}
        </span>
      </div>

      {/* Center Brand Identity & Champagne-Gold Loading Indicator */}
      <div className="relative z-10 flex flex-col items-center text-center gap-8 sm:gap-10 animate-fade-in max-w-md w-full">
        {/* Brand Logo & Tagline */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-md bg-primary-deep/80 border border-accent/50 flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 2L4 21H7.5L12 10L16.5 21H20L12 2Z"
                fill="#C6A66B"
              />
              <path
                d="M9.5 16.5H14.5"
                stroke="#F8F7F3"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex flex-col items-center gap-2">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[0.14em] md:text-[56px] md:leading-[64px] md:tracking-[0.12em] font-semibold text-secondary text-balance">
              {brandName}
            </h1>
            <p className="font-body text-base leading-[26px] text-on-primary/90 tracking-wide">
              {tagline}
            </p>
          </div>
        </div>

        {/* Thin Circular Champagne Gold Loading Indicator */}
        <div className="flex flex-col items-center gap-5">
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Continuously Rotating Outer Thin Ring */}
            <svg
              className="absolute inset-0 w-full h-full animate-ring-spin"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="rgba(248, 247, 243, 0.14)"
                strokeWidth="1.5"
              />
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="#C6A66B"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray="90 200"
              />
            </svg>

            {hasDeterminateProgress ? (
              <span className="font-title text-[18px] leading-[26px] font-semibold text-secondary tabular-nums">
                {Math.round(clampedProgress)}%
              </span>
            ) : (
              <>
                <svg
                  className="absolute inset-0 w-full h-full animate-ring-spin-reverse"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="35"
                    fill="none"
                    stroke="rgba(198, 166, 107, 0.35)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeDasharray="48 172"
                  />
                </svg>
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rotate-45 border border-accent/85 bg-accent/20"
                />
              </>
            )}
          </div>

          {/* Smoothly Transitioning Loading Message */}
          <p
            className={cn(
              'font-body text-sm leading-[22px] text-on-primary/90 transition-[opacity,transform] duration-[280ms] ease-[cubic-bezier(0.2,0,0,1)] min-h-6',
              isMessageVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-0.5'
            )}
          >
            {currentMessage}
          </p>
        </div>
      </div>

      {/* Bottom Section: Horizontal Indeterminate / Determinate Bar & Tagline */}
      <div className="relative z-10 w-full max-w-xs flex flex-col items-center gap-4">
        <div className="w-full h-0.5 bg-on-primary/15 rounded-full overflow-hidden">
          {hasDeterminateProgress ? (
            <div
              className="h-full bg-accent transition-[width] duration-[280ms] ease-[cubic-bezier(0.2,0,0,1)]"
              style={{ width: `${clampedProgress}%` }}
            />
          ) : (
            <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent animate-indeterminate-sweep" />
          )}
        </div>
        <p className="font-label text-xs leading-4 font-semibold uppercase text-accent-tint tracking-[0.12em] text-center">
          {footerTagline}
        </p>
      </div>
    </div>
  );
}

export default FullScreenLoader;
