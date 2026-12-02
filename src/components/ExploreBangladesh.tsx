/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { DestinationDeal } from '../types';
import { DEFAULT_EXPLORE_BANGLADESH } from '../utils/defaultExploreBangladesh';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

interface ExploreBangladeshProps {
  exploreDestinations?: DestinationDeal[];
  onSelectDestination: (destinationName: string) => void;
}

export default function ExploreBangladesh({
  exploreDestinations,
  onSelectDestination,
}: ExploreBangladeshProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeDestinations = useMemo(() => {
    if (Array.isArray(exploreDestinations) && exploreDestinations.length > 0) {
      return exploreDestinations;
    }
    return DEFAULT_EXPLORE_BANGLADESH;
  }, [exploreDestinations]);

  const canSeamlessLoop = activeDestinations.length >= 3;

  const displayDestinations = useMemo(() => {
    return canSeamlessLoop ? [...activeDestinations, ...activeDestinations] : activeDestinations;
  }, [activeDestinations, canSeamlessLoop]);

  const stepCarousel = (direction: 'next' | 'prev' = 'next') => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    if (scrollWidth <= clientWidth + 4) return;

    const cards = Array.from(container.children) as HTMLElement[];
    if (cards.length === 0) return;

    const baseOffset = cards[0].offsetLeft;
    const itemCount = activeDestinations.length;
    const cycleWidth = canSeamlessLoop && cards[itemCount]
      ? cards[itemCount].offsetLeft - baseOffset
      : 0;

    if (direction === 'next') {
      if (canSeamlessLoop && cycleWidth > 0 && scrollLeft >= cycleWidth - 8) {
        container.scrollLeft = Math.max(0, scrollLeft - cycleWidth);
        window.requestAnimationFrame(() => {
          const currentLeft = container.scrollLeft;
          const nextCard = cards.find((card) => card.offsetLeft - baseOffset > currentLeft + 8);
          if (nextCard) {
            container.scrollTo({ left: nextCard.offsetLeft - baseOffset, behavior: 'smooth' });
          }
        });
        return;
      }

      if (!canSeamlessLoop && scrollLeft + clientWidth >= scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }

      const nextCard = cards.find((card) => card.offsetLeft - baseOffset > scrollLeft + 8);
      if (nextCard) {
        container.scrollTo({ left: nextCard.offsetLeft - baseOffset, behavior: 'smooth' });
      }
    } else {
      if (canSeamlessLoop && cycleWidth > 0 && scrollLeft <= 8) {
        container.scrollLeft = cycleWidth;
        window.requestAnimationFrame(() => {
          const prevCard = cards[itemCount - 1];
          if (prevCard) {
            container.scrollTo({ left: prevCard.offsetLeft - baseOffset, behavior: 'smooth' });
          }
        });
        return;
      }

      if (!canSeamlessLoop && scrollLeft <= 10) {
        container.scrollTo({ left: scrollWidth - clientWidth, behavior: 'smooth' });
        return;
      }

      const prevCards = cards.filter((card) => card.offsetLeft - baseOffset < scrollLeft - 8);
      const prevCard = prevCards[prevCards.length - 1];
      container.scrollTo({
        left: prevCard ? prevCard.offsetLeft - baseOffset : 0,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (isPaused || activeDestinations.length <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      stepCarousel('next');
    }, 2000);

    return () => window.clearInterval(interval);
  }, [isPaused, activeDestinations.length, stepCarousel]);

  if (activeDestinations.length === 0) {
    return null;
  }

  return (
    <section id="explore-bangladesh" className="py-12 sm:py-16 bg-[#F8FAFC] border-y border-slate-200/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        {/* Section Header */}
        <div className="mb-6 sm:mb-10 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
            Discover Bangladesh
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
            Immerse yourself in scenic landscapes, coastal beauty, and vibrant heritage across Cox's Bazar, Sylhet, Chittagong, Gazipur, and beyond. Plan your tour today!
          </p>
        </div>

        {/* Single-Row Continuous Smooth Auto-Scrolling Carousel */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="relative flex flex-nowrap gap-3.5 sm:gap-6 overflow-x-auto smooth-horizontal-scroll pb-2 pt-1"
        >
          {displayDestinations.map((dest, index) => {
            const imgSrc = optimizeCloudinaryUrl(dest.imageUrl, 800);
            const cardKey = `${dest.id}-${index}`;
            return (
              <button
                key={cardKey}
                type="button"
                onClick={() => onSelectDestination(dest.name)}
                className="group shrink-0 w-[calc(50%-7px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-2xl cursor-pointer"
              >
                {/* Image Card Matching Screenshot Style */}
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/60 shadow-md">
                  {imgSrc && !failedImages[dest.id] ? (
                    <img
                      src={imgSrc}
                      alt={dest.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [dest.id]: true }))}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-blue-900 flex flex-col items-center justify-center p-4 text-white/90 text-center">
                      <MapPin className="w-10 h-10 mb-2 opacity-80" />
                      <span className="text-xs font-semibold">{dest.name}</span>
                    </div>
                  )}

                  {/* Bottom Gradient Scrim matching screenshot exactly */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white">
                    <h3 className="text-base sm:text-lg font-bold tracking-tight drop-shadow-sm">
                      {dest.name}
                    </h3>
                    {dest.subtitle && (
                      <p className="text-xs text-white/90 font-medium mt-0.5">
                        {dest.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        {/* Custom Animated Indicator Dots matching screenshot */}
        {activeDestinations.length > 1 && (
          <div className="flex items-center justify-center gap-2.5 mt-6 sm:mt-8">
            {activeDestinations.map((dest, idx) => {
              const activeIndex = Math.round(scrollRef.current ? scrollRef.current.scrollLeft / (scrollRef.current.clientWidth / 2) : 0) % activeDestinations.length;
              const isCurrent = idx === (activeIndex % activeDestinations.length);
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => {
                    const container = scrollRef.current;
                    if (!container) return;
                    const cards = Array.from(container.children) as HTMLElement[];
                    if (cards[idx]) {
                      container.scrollTo({ left: cards[idx].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
                    }
                  }}
                  aria-label={`Go to ${dest.name}`}
                  className="relative p-1 focus:outline-none cursor-pointer"
                >
                  <span className={`block rounded-full transition-all duration-300 ${
                    isCurrent 
                      ? 'w-3.5 h-3.5 bg-blue-600 shadow-sm' 
                      : 'w-2 h-2 bg-blue-200 hover:bg-blue-300'
                  }`} />
                  {isCurrent && (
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
