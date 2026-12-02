/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';

interface TrustStripProps {
  onSelectDestination: (destination: string, serviceId: string) => void;
}

const METRICS = [
  { value: '10+ Years', label: 'Consultancy Experience' },
  { value: '98.5%', label: 'Visa Documentation Accuracy' },
  { value: '15,000+', label: 'Travelers Assisted' },
  { value: '50+', label: 'Countries Covered' },
];

const POPULAR_DESTINATIONS = [
  { name: 'Schengen Europe', category: 'Visit & Work', serviceId: '1' },
  { name: 'United Kingdom', category: 'Student & Visit', serviceId: '2' },
  { name: 'Romania & Italy', category: 'Work Permit', serviceId: '3' },
  { name: 'India Medical', category: 'Fast-Track', serviceId: '4' },
  { name: 'Canada & USA', category: 'Visit & Study', serviceId: '1' },
  { name: 'UAE & Saudi Arabia', category: 'Air Ticket & Visa', serviceId: '8' },
];

export default function TrustStrip({ onSelectDestination }: TrustStripProps) {
  return (
    <section className="bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-12 py-6 sm:py-8">
        {/* 4-Column Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 pb-6 border-b border-slate-200/70">
          {METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                {metric.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Popular Visa & Travel Corridors */}
        <div className="pt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-xs font-semibold text-slate-500 shrink-0">
            Popular Visa &amp; Travel Corridors:
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {POPULAR_DESTINATIONS.map((dest) => (
              <button
                key={dest.name}
                type="button"
                onClick={() => onSelectDestination(dest.name, dest.serviceId)}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{dest.name}</span>
                <span className="text-slate-400 font-normal" aria-hidden="true">·</span>
                <span className="text-slate-500 group-hover:text-blue-600 font-medium">{dest.category}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
