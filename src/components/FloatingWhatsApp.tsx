import React, { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl } from '../utils/realEstateLogic';

export function FloatingWhatsApp() {
  const { siteData } = useSiteData();
  const { business } = siteData;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="Contact Simani Real Estate Services via WhatsApp"
          className="w-72 sm:w-80 bg-[#FFFFFF] border border-[#D6B46A]/45 rounded-lg shadow-xl overflow-hidden text-[#202938]"
        >
          <div className="bg-[#101C32] px-4 py-3.5 flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-sm font-semibold text-[#FAF8F2] tracking-wide">
                SIMANI REAL ESTATE SERVICES
              </p>
              <p className="text-xs text-[#E8D6A8] mt-0.5">How would you like to contact us?</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp contact panel"
              className="p-1 text-[#FAF8F2]/80 hover:text-white rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-2.5 bg-[#FAF8F2]">
            <a
              href={buildWhatsAppUrl(business.primaryPhoneE164)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full min-h-[44px] px-3.5 py-2.5 bg-[#101C32] hover:bg-[#173B68] text-[#FAF8F2] rounded transition-colors text-sm font-medium"
            >
              <span>WhatsApp Primary Number</span>
              <span className="text-xs text-[#D6B46A] tabular-nums">
                {business.primaryPhoneDisplay}
              </span>
            </a>
            <a
              href={buildWhatsAppUrl(business.secondaryPhoneE164)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#101C32]/20 hover:border-[#D6B46A] text-[#101C32] rounded transition-colors text-sm font-medium"
            >
              <span>WhatsApp Secondary Number</span>
              <span className="text-xs text-[#173B68] tabular-nums">
                {business.secondaryPhoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open WhatsApp contact options"
        className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#101C32] hover:bg-[#173B68] text-[#FAF8F2] border border-[#D6B46A] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
      >
        <MessageCircle className="w-4 h-4 text-[#D6B46A]" />
        <span className="text-xs font-semibold tracking-wide whitespace-nowrap">WhatsApp Us</span>
      </button>
    </div>
  );
}
