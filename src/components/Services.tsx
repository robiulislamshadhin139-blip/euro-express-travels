/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Service } from '../types';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

interface ServicesProps {
  services: Service[];
  whatsappNumber: string;
  onRequestService: (serviceId: string) => void;
  onPreviewService: (service: Service) => void;
}

const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon className={className} /> : <LucideIcons.HelpCircle className={className} />;
};

type ServiceCategory = 'all' | 'visa' | 'travel' | 'docs';

function getServiceCategory(service: Service): Exclude<ServiceCategory, 'all'> {
  const text = `${service.title} ${service.description}`.toLowerCase();
  if (text.includes('hotel') || text.includes('air ticket') || text.includes('flight') || text.includes('insurance')) {
    return 'travel';
  }
  if (text.includes('passport') || text.includes('police') || text.includes('gd') || text.includes('clearance')) {
    return 'docs';
  }
  return 'visa';
}

export default function Services({ services, whatsappNumber, onRequestService, onPreviewService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories: Array<{ id: ServiceCategory; label: string }> = [
    { id: 'all', label: 'All Services' },
    { id: 'visa', label: 'Visas & Permits' },
    { id: 'travel', label: 'Tickets & Hotels' },
    { id: 'docs', label: 'Passports & Docs' },
  ];

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter((service) => getServiceCategory(service) === activeCategory);

  return (
    <section id="services" className="pt-16 pb-12 sm:pt-20 sm:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-5">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
              Our Visa &amp; Travel Services
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
              Transparent documentation, embassy-compliant preparation, and fast processing across every travel category.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              onClick={() => onPreviewService(service)}
              className="bg-white rounded-2xl border border-slate-200/80 hover:border-blue-300 shadow-xs hover:shadow-md transition-all duration-150 group flex flex-col overflow-hidden cursor-pointer"
            >
              {service.imageUrl && !failedImages[service.id] ? (
                <div className="w-full bg-slate-50 overflow-hidden relative flex justify-center items-center border-b border-slate-100 h-[92px] sm:h-[210px]">
                  <img 
                    src={optimizeCloudinaryUrl(service.imageUrl, 800)} 
                    alt={service.title} 
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [service.id]: true }))}
                    className="w-full h-full object-cover sm:object-contain group-hover:scale-[1.03] transition-transform duration-200" 
                  />
                  <div className="hidden sm:flex absolute top-3.5 left-3.5 w-10 h-10 bg-white/95 text-blue-700 rounded-xl items-center justify-center border border-slate-200/70 shadow-xs">
                    <IconComponent name={service.icon} className="w-5 h-5" />
                  </div>
                </div>
              ) : (
                <div className="px-3 pt-4 pb-1 sm:px-6 sm:pt-6 sm:pb-0 flex justify-center sm:justify-start">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center sm:mb-4 group-hover:bg-blue-700 group-hover:text-white transition-colors duration-150">
                    <IconComponent name={service.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>
              )}

              <div className={`p-3 sm:px-6 ${service.imageUrl && !failedImages[service.id] ? 'sm:pt-5' : 'sm:pt-0'} sm:pb-6 flex flex-col flex-grow`}>
                {/* Mobile Title & Arrow */}
                <div className="flex sm:hidden items-center justify-between w-full gap-1.5">
                  <h3 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">{service.title}</h3>
                  <LucideIcons.ArrowRight className="w-3.5 h-3.5 text-blue-700 flex-shrink-0" />
                </div>

                {/* Desktop Title */}
                <h3 className="hidden sm:block text-lg font-bold text-slate-900 mb-2 tracking-tight group-hover:text-blue-700 transition-colors duration-150">
                  {service.title}
                </h3>
                
                {/* Desktop Description */}
                <p className="hidden sm:block text-sm text-slate-600 mb-6 leading-relaxed flex-grow line-clamp-3">
                  {service.description}
                </p>
                
                {/* Desktop Request Button */}
                <button 
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRequestService(service.id);
                  }}
                  className="hidden sm:flex mt-auto w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-blue-700 text-slate-800 hover:text-white font-semibold text-xs transition-colors duration-150 items-center justify-center gap-2 border border-slate-200/80 hover:border-blue-700 cursor-pointer"
                >
                  <span>Request Service</span>
                  <LucideIcons.ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
