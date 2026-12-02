import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { BusinessProfile, PropertyListing } from '../types/realEstate';
import { buildWhatsAppUrl, formatCurrencyKES } from '../utils/realEstateLogic';
import { ResilientImage } from './ResilientImage';

interface PropertyCardProps {
  property: PropertyListing;
  business: BusinessProfile;
  onViewDetails: (propertyId: string) => void;
}

export function PropertyCard({ property, business, onViewDetails }: PropertyCardProps) {
  const metaSegments: string[] = [property.location, property.category, property.purpose];
  if (property.bedrooms !== null) {
    metaSegments.push(`${property.bedrooms} Bed`);
  }
  if (property.bathrooms !== null) {
    metaSegments.push(`${property.bathrooms} Bath`);
  }
  if (property.landSize) {
    metaSegments.push(property.landSize);
  }

  return (
    <article className="group bg-white border border-[#101C32]/12 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#101C32]">
        <ResilientImage
          src={property.images[0]}
          alt={`${property.title} in ${property.location}`}
          fallbackTitle={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#101C32]/75 to-transparent pointer-events-none" />
        <p className="absolute bottom-3 left-4 text-xs font-medium text-[#FAF8F2]">
          {property.availability}
        </p>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <p className="text-xs text-[#667085] leading-relaxed">
          {metaSegments.join(' · ')}
        </p>

        <h3 className="font-display text-xl font-semibold text-[#101C32] mt-2 leading-snug">
          {property.title}
        </h3>

        <p className="text-base font-semibold text-[#173B68] mt-2 tabular-nums">
          {formatCurrencyKES(property.priceKes, property.priceNote)}
        </p>

        <p className="text-sm text-[#202938]/85 mt-3 leading-relaxed line-clamp-3 flex-1">
          {property.description}
        </p>

        <div className="mt-6 pt-4 border-t border-[#101C32]/10 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(property.id)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#101C32] rounded transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D6B46A]" />
          </button>

          <a
            href={buildWhatsAppUrl(business.primaryPhoneE164, { propertyTitle: property.title })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
