import React, { useState } from 'react';
import { ArrowLeft, Check, MessageCircle, Phone } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, formatCurrencyKES } from '../utils/realEstateLogic';

interface PropertyDetailPageProps {
  propertyId: string;
  onNavigate: (path: string) => void;
}

export function PropertyDetailPage({ propertyId, onNavigate }: PropertyDetailPageProps) {
  const { siteData, setContactPrefill } = useSiteData();
  const { business, properties } = siteData;
  const property = properties.find((p) => p.id === propertyId);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!property) {
    return (
      <div className="pt-28 pb-20 bg-[#FAF8F2] min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h1 className="font-display text-3xl font-semibold text-[#101C32]">
            Property Listing Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#667085]">
            This property may have been removed or is no longer available. Browse verified listings
            or contact Simani Real Estate Services for direct assistance.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/properties')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#101C32] hover:bg-[#173B68] rounded transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#D6B46A]" />
              <span>Back to Properties</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeImage = property.images[activeImageIdx] || property.images[0];

  const handleInquiryForm = () => {
    setContactPrefill({
      inquiryType:
        property.purpose === 'Rent'
          ? 'Renting a Property'
          : property.category === 'Land & Plot'
            ? 'Land Inquiry'
            : 'Buying a Property',
      propertyOfInterest: property.title,
      subject: `Inquiry: ${property.title}`,
      message: `Hello Simani Real Estate Services, I would like more details and viewing availability for "${property.title}" in ${property.location}.`,
    });
    onNavigate('/contact');
  };

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/properties')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#173B68] hover:text-[#101C32] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#101C32]/12 bg-[#101C32]">
              <ResilientImage
                src={activeImage}
                alt={`${property.title} — ${property.location}`}
                fallbackTitle={property.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {property.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {property.images.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photo ${idx + 1} of ${property.title}`}
                    className={`aspect-[4/3] rounded overflow-hidden border-2 transition-all ${
                      idx === activeImageIdx
                        ? 'border-[#D6B46A]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={imgUrl}
                      alt={`${property.title} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Property Details & Inquiry Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#101C32]/12 rounded-lg p-7 space-y-5">
              <div>
                <p className="text-xs text-[#667085]">
                  {property.location} · {property.category} · {property.purpose} ·{' '}
                  {property.availability}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32] mt-2">
                  {property.title}
                </h1>
                <p className="text-2xl font-semibold text-[#173B68] mt-3 tabular-nums">
                  {formatCurrencyKES(property.priceKes, property.priceNote)}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#101C32]/10 text-center">
                <div>
                  <p className="text-xs text-[#667085]">Bedrooms</p>
                  <p className="text-base font-semibold text-[#101C32] mt-0.5 tabular-nums">
                    {property.bedrooms !== null ? property.bedrooms : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#667085]">Bathrooms</p>
                  <p className="text-base font-semibold text-[#101C32] mt-0.5 tabular-nums">
                    {property.bathrooms !== null ? property.bathrooms : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#667085]">Land Size</p>
                  <p className="text-base font-semibold text-[#101C32] mt-0.5">
                    {property.landSize || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={buildWhatsAppUrl(business.primaryPhoneE164, {
                    propertyTitle: property.title,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>ENQUIRE ABOUT THIS PROPERTY (PRIMARY WHATSAPP)</span>
                </a>

                <a
                  href={buildWhatsAppUrl(business.secondaryPhoneE164, {
                    propertyTitle: property.title,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] border border-[#101C32]/20 hover:border-[#D6B46A] rounded transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#173B68]" />
                  <span>WhatsApp Secondary ({business.secondaryPhoneDisplay})</span>
                </a>

                <button
                  type="button"
                  onClick={handleInquiryForm}
                  className="w-full min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#101C32] rounded transition-colors"
                >
                  Arrange Viewing via Contact Form
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#667085]">
                <a
                  href={`tel:${business.primaryPhoneE164}`}
                  className="inline-flex items-center gap-1.5 text-[#173B68] font-medium hover:underline tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {business.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:${business.secondaryPhoneE164}`}
                  className="inline-flex items-center gap-1.5 text-[#173B68] font-medium hover:underline tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {business.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white border border-[#101C32]/12 rounded-lg p-7 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#101C32]">
              Property Overview
            </h2>
            <p className="text-sm sm:text-base text-[#202938]/85 mt-4 leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#101C32]/12 rounded-lg p-7 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#101C32]">
              Key Property Features
            </h2>
            {property.features.length > 0 ? (
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#202938]">
                {property.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#D6B46A] mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#667085] mt-4">
                Contact our customer care team for complete feature specifications and viewing
                documentation.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
