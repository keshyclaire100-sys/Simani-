import React, { useState } from 'react';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl } from '../utils/realEstateLogic';

interface FaqsPageProps {
  onNavigate: (path: string) => void;
}

export function FaqsPage({ onNavigate }: FaqsPageProps) {
  const { siteData } = useSiteData();
  const { business, faqs } = siteData;
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="pt-20 bg-[#FAF8F2] min-h-screen">
      <section className="bg-[#101C32] text-[#FAF8F2] py-16 sm:py-20 border-b border-[#D6B46A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            Frequently Asked Questions
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-3">
            Answers &amp; Client Guidance
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F2]/80 mt-4 max-w-2xl leading-relaxed">
            Clear answers about Simani Real Estate Services, how to explore property options, and
            how to reach our customer care team in Kitutu Chache North, Kenya.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white border border-[#101C32]/12 rounded-lg divide-y divide-[#101C32]/10 shadow-sm">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F2]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173B68]"
                    >
                      <span className="font-display text-lg font-semibold text-[#101C32]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#173B68] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#D6B46A]' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#202938]/85 leading-relaxed space-y-2"
                    >
                      <p>{faq.answer}</p>
                      {faq.isPlaceholderAnswer && (
                        <p className="text-xs text-[#667085]">
                          Editable Note: Business owners can update this answer directly inside the
                          Owner Portal once final details are confirmed.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-[#101C32] text-[#FAF8F2] rounded-lg p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-semibold">Still Have a Question?</h2>
              <p className="text-sm text-[#FAF8F2]/80">
                Speak directly with our team on {business.primaryPhoneDisplay} or{' '}
                {business.secondaryPhoneDisplay}, or send a WhatsApp message.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(business.primaryPhoneE164)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Primary</span>
              </a>
              <a
                href={`tel:${business.primaryPhoneE164}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#173B68]/80 rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6B46A]" />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] border border-[#FAF8F2]/30 hover:border-[#D6B46A] rounded transition-colors"
              >
                <span>Contact Form</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
