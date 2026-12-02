/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Plane, Globe, Hotel, Clock } from 'lucide-react';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

interface HeroProps {
  title: string;
  subtitle: string;
  heroBannerUrl?: string;
  onRequestService: (serviceId?: string) => void;
  onTalkToUs: () => void;
}

export default function Hero({ title, subtitle, heroBannerUrl, onRequestService, onTalkToUs }: HeroProps) {
  const rawBg = heroBannerUrl || "https://res.cloudinary.com/lbbij0gf/image/upload/v1789362853/ChatGPT_Image_Sep_14_2026_11_12_39_AM.png";
  const bgImage = optimizeCloudinaryUrl(rawBg, 1200);

  const scrollToHotels = () => {
    const el = document.getElementById('best-hotels');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onRequestService('7');
    }
  };

  return (
    <section className="relative min-h-[auto] sm:min-h-[580px] overflow-hidden flex items-center pt-16 lg:pt-20 bg-slate-950">
      {/* Background Banner Image with Measured Contrast Scrim */}
      <div className="absolute inset-0">
        <img 
          src={bgImage} 
          alt="Euro Express Travels Banner" 
          fetchPriority="high"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain sm:object-cover bg-slate-950"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-12 relative z-10 w-full flex flex-col gap-6 lg:gap-12 py-7 sm:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12 w-full">
          <div className="lg:w-2/3 w-full">
            <p className="text-blue-300 text-[11px] sm:text-xs font-semibold tracking-wide mb-2.5 sm:mb-4">
              Premier Visa &amp; Travel Consultancy · Bangladesh
            </p>
            <h1 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.12] mb-3 sm:mb-6 tracking-tight text-balance max-w-2xl">
              Global Reach, <span className="text-blue-400">Local Expertise.</span>
            </h1>
            <p className="text-slate-200/90 text-xs sm:text-lg max-w-lg mb-5 sm:mb-8 leading-relaxed font-normal">
              {subtitle}
            </p>
            <div className="flex flex-row gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onRequestService()}
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 text-xs sm:text-base font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Service</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={onTalkToUs}
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 text-xs sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl transition-colors duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Talk With Us
              </button>
            </div>
          </div>

          {/* Express Desk Quick Shortcuts Card - Shown on desktop in grid or below on mobile */}
          <div className="hidden lg:block lg:w-1/3 w-full">
            <div className="bg-slate-950/70 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/15 text-white w-full">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight">Express Travel Desk</h2>
                  <p className="text-[11px] text-slate-300 mt-0.5">Direct service shortcuts</p>
                </div>
                <span className="text-[11px] font-mono tabular-nums text-blue-300">98.5% Approval</span>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => onRequestService('1')}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 transition-colors duration-150 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-slate-100">
                    <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                    Worldwide &amp; Schengen Visas
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => onRequestService('8')}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 transition-colors duration-150 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-slate-100">
                    <Plane className="w-4 h-4 text-blue-400 shrink-0" />
                    International Air Ticketing
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={scrollToHotels}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 transition-colors duration-150 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-slate-100">
                    <Hotel className="w-4 h-4 text-blue-400 shrink-0" />
                    Best Hotel &amp; Resort Deals
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-300 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Open Daily 09:00 – 21:00 · Bahubal, Hobiganj</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
