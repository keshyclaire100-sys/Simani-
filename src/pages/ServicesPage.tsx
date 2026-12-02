import React, { useEffect, useState } from 'react';
import { ArrowRight, Building, Compass, MessageCircle, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import type { ServiceItem } from '../types/realEstate';
import { buildWhatsAppUrl } from '../utils/realEstateLogic';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { siteData, setContactPrefill } = useSiteData();
  const { business, services } = siteData;
  const activeServices = services.filter((s) => s.enabled);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const handleServiceContact = (service: ServiceItem) => {
    setSelectedService(null);
    setContactPrefill({
      inquiryType: service.name.toLowerCase().includes('land')
        ? 'Land Inquiry'
        : service.name.toLowerCase().includes('management')
          ? 'Property Management'
          : service.name.toLowerCase().includes('rental')
            ? 'Renting a Property'
            : 'General Inquiry',
      subject: `Service Inquiry: ${service.name}`,
      message: `Hello Simani Real Estate Services, I would like to learn more about your ${service.name} services.`,
    });
    onNavigate('/contact');
  };

  return (
    <div className="pt-20 bg-[#FAF8F2] min-h-screen">
      <section className="bg-[#101C32] text-[#FAF8F2] py-16 sm:py-20 border-b border-[#D6B46A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            Our Real Estate Services
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-3 max-w-3xl leading-tight">
            Structured Real Estate Categories Tailored to Your Property Goals
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F2]/80 mt-4 max-w-2xl leading-relaxed">
            The categories below are editable service frameworks prepared for Simani Real Estate
            Services. Please contact our team directly to confirm specific service availability for
            your inquiry.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#101C32]/12 rounded-lg overflow-hidden shadow-sm flex flex-col"
              >
                <div className="aspect-[16/9] bg-[#101C32] overflow-hidden relative">
                  {service.imageUrl ? (
                    <ResilientImage
                      src={service.imageUrl}
                      alt={`${service.name} — Simani Real Estate Services property showcase`}
                      fallbackTitle={service.name}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#101C32] via-[#173B68] to-[#101C32] text-[#FAF8F2] p-8 text-center">
                      {service.visualVariant === 'management' ? (
                        <Building className="w-10 h-10 text-[#D6B46A] mb-3" strokeWidth={1.5} />
                      ) : (
                        <Compass className="w-10 h-10 text-[#D6B46A] mb-3" strokeWidth={1.5} />
                      )}
                      <p className="font-display text-2xl font-semibold text-[#FAF8F2]">
                        {service.name}
                      </p>
                      <p className="text-xs text-[#E8D6A8] mt-1.5">
                        Simani Real Estate Services · Kitutu Chache North
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <p className="text-xs text-[#667085]">
                    {service.number}. {service.editableNote}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#101C32] mt-2">
                    {service.name}
                  </h2>
                  <p className="text-sm text-[#202938]/85 mt-3 leading-relaxed flex-1">
                    {service.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#101C32]/10 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#101C32] border border-[#101C32]/25 hover:border-[#D6B46A] rounded transition-colors"
                    >
                      <span>Learn More</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleServiceContact(service)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#101C32] rounded transition-colors"
                    >
                      <span>Contact Us</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D6B46A]" />
                    </button>

                    <a
                      href={buildWhatsAppUrl(business.primaryPhoneE164, {
                        serviceName: service.name,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Learn More Service Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 bg-[#101C32]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white border border-[#D6B46A]/40 rounded-lg max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#101C32] px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#D6B46A]">Service Category {selectedService.number}</p>
                <h3
                  id="service-modal-title"
                  className="font-display text-xl font-semibold text-[#FAF8F2]"
                >
                  {selectedService.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="p-2 text-[#FAF8F2]/80 hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-[#202938]/90 leading-relaxed">{selectedService.summary}</p>
              <p className="text-sm text-[#667085] leading-relaxed">{selectedService.details}</p>
              <div className="pt-4 border-t border-[#101C32]/10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleServiceContact(selectedService)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#101C32] rounded transition-colors"
                >
                  <span>Contact Us About This Service</span>
                </button>
                <a
                  href={buildWhatsAppUrl(business.primaryPhoneE164, {
                    serviceName: selectedService.name,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
