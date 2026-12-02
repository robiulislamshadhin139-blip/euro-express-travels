/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import { DestinationDeal } from '../types';
import { DEFAULT_DESTINATIONS } from '../utils/defaultDestinations';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

interface PopularDestinationsProps {
  destinations?: DestinationDeal[];
  onSelectDestination: (destinationName: string) => void;
}

const VISIBLE_OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

export default function PopularDestinations({
  destinations,
  onSelectDestination,
}: PopularDestinationsProps) {
  const activeDestinations = useMemo(() => {
    if (Array.isArray(destinations)) {
      return destinations;
    }
    return DEFAULT_DESTINATIONS;
  }, [destinations]);

  const count = activeDestinations.length;
  const [step, setStep] = useState(() => (count >= 3 ? 2 : 0));
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  // One-direction continuous auto-advance (right to left, one card at a time)
  useEffect(() => {
    if (isPaused || count <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isPaused, count]);

  if (count === 0) {
    return null;
  }

  const activeDotIndex = ((step % count) + count) % count;

  const handleDotClick = (targetIndex: number) => {
    const forwardDiff = (targetIndex - activeDotIndex + count) % count;
    if (forwardDiff > 0) {
      setStep((prev) => prev + forwardDiff);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;

    if (startX !== null && endX !== null) {
      const deltaX = endX - startX;
      if (deltaX < -35) {
        setStep((prev) => prev + 1);
      } else if (deltaX > 35) {
        setStep((prev) => prev - 1);
      }
    }
    setIsPaused(false);
  };

  const getCardStyle = (offset: number): React.CSSProperties => {
    if (offset === 0) {
      return {
        transform: 'translate3d(0%, 0, 0) perspective(1100px) scale(1) rotateY(0deg)',
        opacity: 1,
        zIndex: 30,
      };
    }
    if (offset === -1) {
      return {
        transform: 'translate3d(-104%, 0, 0) perspective(1100px) scale(0.93) rotateY(15deg)',
        opacity: 1,
        zIndex: 20,
      };
    }
    if (offset === 1) {
      return {
        transform: 'translate3d(104%, 0, 0) perspective(1100px) scale(0.93) rotateY(-15deg)',
        opacity: 1,
        zIndex: 20,
      };
    }
    if (offset === -2) {
      return {
        transform: 'translate3d(-203%, 0, 0) perspective(1100px) scale(0.85) rotateY(22deg)',
        opacity: 0.95,
        zIndex: 10,
      };
    }
    if (offset === 2) {
      return {
        transform: 'translate3d(203%, 0, 0) perspective(1100px) scale(0.85) rotateY(-22deg)',
        opacity: 0.95,
        zIndex: 10,
      };
    }
    if (offset <= -3) {
      return {
        transform: 'translate3d(-296%, 0, 0) perspective(1100px) scale(0.76) rotateY(26deg)',
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      };
    }
    return {
      transform: 'translate3d(296%, 0, 0) perspective(1100px) scale(0.76) rotateY(-26deg)',
      opacity: 0,
      zIndex: 0,
      pointerEvents: 'none',
    };
  };

  const visibleSlots = count === 1 ? [0] : VISIBLE_OFFSETS;

  return (
    <section id="popular-destinations" className="py-12 sm:py-16 bg-white border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
            Featured Travel Destinations
          </h2>
          <p className="mt-2.5 text-slate-600 text-xs sm:text-sm leading-relaxed">
            Discover sought-after places across Asia, Europe, North America, and beyond. Plan your visa, flights, and stays effortlessly with Euro Express Travels.
          </p>
        </div>

        {/* 3D Perspective Curved Carousel Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative max-w-6xl mx-auto h-[270px] sm:h-[330px] lg:h-[355px] flex items-center justify-center overflow-hidden select-none"
        >
          {visibleSlots.map((offset) => {
            const virtualIndex = step + offset;
            const destIndex = ((virtualIndex % count) + count) % count;
            const dest = activeDestinations[destIndex];
            const imgSrc = optimizeCloudinaryUrl(dest.imageUrl, 700);
            const isCenter = offset === 0;

            return (
              <button
                key={virtualIndex}
                type="button"
                aria-hidden={Math.abs(offset) > 2}
                tabIndex={isCenter ? 0 : -1}
                style={getCardStyle(offset)}
                onClick={() => {
                  if (isCenter) {
                    onSelectDestination(dest.name);
                  } else {
                    setStep((prev) => prev + offset);
                  }
                }}
                className="absolute w-[185px] sm:w-[235px] lg:w-[255px] aspect-[3/4] rounded-2xl overflow-hidden bg-slate-900 shadow-lg transition-all duration-500 ease-out cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 group"
              >
                {imgSrc && !failedImages[dest.id] ? (
                  <img
                    src={imgSrc}
                    alt={dest.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [dest.id]: true }))}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-blue-900 flex flex-col items-center justify-center p-4 text-white/80">
                    <Globe className="w-10 h-10 mb-2 opacity-75" />
                    <span className="text-xs font-semibold text-center">{dest.name}</span>
                  </div>
                )}

                {/* Bottom Gradient Scrim + Title & Availability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                  <h3 className="text-sm sm:text-base font-bold leading-snug tracking-tight line-clamp-1 drop-shadow-sm">
                    {dest.name}
                  </h3>
                  {dest.subtitle && (
                    <p className="text-[11px] sm:text-xs text-white/85 font-medium mt-0.5 line-clamp-1">
                      {dest.subtitle}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Animated Indicator Dots matching screenshot */}
        {count > 1 && (
          <div className="flex items-center justify-center gap-2.5 mt-6 sm:mt-8" aria-label="Destination slides">
            {activeDestinations.map((dest, idx) => {
              const isActive = idx === activeDotIndex;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Show ${dest.name}`}
                  className="relative p-1 focus:outline-none cursor-pointer"
                >
                  <span className={`block rounded-full transition-all duration-300 ${
                    isActive 
                      ? 'w-3.5 h-3.5 bg-blue-600 shadow-sm' 
                      : 'w-2 h-2 bg-blue-200 hover:bg-blue-300'
                  }`} />
                  {isActive && (
                    <span className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-75 pointer-events-none" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
