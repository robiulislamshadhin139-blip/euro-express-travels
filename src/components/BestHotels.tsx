/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Star, MapPin, ArrowUpRight, Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import { HotelDeal } from '../types';
import { DEFAULT_HOTELS } from '../utils/defaultHotels';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

interface BestHotelsProps {
  hotels?: HotelDeal[];
  onBookHotel: (hotelName: string, location: string) => void;
}

export default function BestHotels({ hotels, onBookHotel }: BestHotelsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeHotels = useMemo(() => {
    if (Array.isArray(hotels)) {
      return hotels;
    }
    return DEFAULT_HOTELS;
  }, [hotels]);

  const canSeamlessLoop = activeHotels.length >= 4;

  const displayHotels = useMemo(() => {
    return canSeamlessLoop ? [...activeHotels, ...activeHotels] : activeHotels;
  }, [activeHotels, canSeamlessLoop]);

  const stepCarousel = useCallback((direction: 'next' | 'prev' = 'next') => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    if (scrollWidth <= clientWidth + 4) return;

    const cards = Array.from(container.children) as HTMLElement[];
    if (cards.length === 0) return;

    const baseOffset = cards[0].offsetLeft;
    const itemCount = activeHotels.length;
    const cycleWidth = canSeamlessLoop && cards[itemCount]
      ? cards[itemCount].offsetLeft - baseOffset
      : 0;

    if (direction === 'next') {
      if (canSeamlessLoop && cycleWidth > 0 && scrollLeft >= cycleWidth - 8) {
        // Instantly reset to equivalent position in first cycle without visual jump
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
  }, [activeHotels.length, canSeamlessLoop]);

  useEffect(() => {
    if (isPaused || activeHotels.length <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      stepCarousel('next');
    }, 2000);

    return () => window.clearInterval(interval);
  }, [isPaused, activeHotels.length, stepCarousel]);

  if (activeHotels.length === 0) {
    return null;
  }

  return (
    <section id="best-hotels" className="py-12 sm:py-20 bg-[#F4F7FB] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
              Top Recommended Hotels & Resorts
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
              Explore premium hotels, cozy villas, and comfortable resorts curated by Euro Express Travels. Secure your short-term and long-term accommodation deals today.
            </p>
          </div>

          {activeHotels.length > 1 && (
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => stepCarousel('prev')}
                aria-label="Previous hotel"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-blue-700 hover:border-blue-300 flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepCarousel('next')}
                aria-label="Next hotel"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-blue-700 hover:border-blue-300 flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Single-Row Continuous One-Direction Auto-Scrolling Hotel Carousel */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="relative flex flex-nowrap gap-3.5 sm:gap-6 overflow-x-auto smooth-horizontal-scroll pb-2 pt-1"
        >
          {displayHotels.map((hotel, index) => {
            const imgSrc = optimizeCloudinaryUrl(hotel.imageUrl, 800);
            const cardKey = `${hotel.id}-${index}`;
            return (
              <button
                key={cardKey}
                type="button"
                onClick={() => onBookHotel(hotel.name, hotel.location)}
                className="group snap-start shrink-0 w-[calc(50%-7px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-2xl cursor-pointer"
              >
                {/* Clean Image Card */}
                <div className="relative w-full aspect-[4/4.1] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/60">
                  {imgSrc && !failedImages[hotel.id] ? (
                    <img
                      src={imgSrc}
                      alt={`${hotel.name} in ${hotel.location}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [hotel.id]: true }))}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-blue-900 flex flex-col items-center justify-center p-4 text-white/90 text-center">
                      <Building2 className="w-10 h-10 mb-2 opacity-80" />
                      <span className="text-xs font-semibold">{hotel.name}</span>
                    </div>
                  )}

                  {/* Subtle bottom contrast scrim only on hover for book prompt */}
                  <div className="hidden sm:flex absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 items-center justify-between text-white">
                    <span className="text-xs font-semibold tracking-tight">Request Deal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Clean Typography Below Image */}
                <div className="pt-2.5 sm:pt-3 px-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors duration-150 leading-snug line-clamp-1">
                    {hotel.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs sm:text-sm text-slate-600 tabular-nums">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" />
                      {hotel.rating}
                    </span>
                    <span className="text-slate-500">({hotel.reviewCount} reviews)</span>
                    {hotel.region && (
                      <>
                        <span className="hidden sm:inline text-slate-400" aria-hidden="true">·</span>
                        <span className="hidden sm:inline-flex items-center gap-0.5 text-slate-500 text-xs">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {hotel.region}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
