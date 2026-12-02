import React, { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { PropertySearchPanel } from '../components/PropertySearchPanel';
import { EMPTY_PROPERTY_FILTERS, useSiteData } from '../context/SiteDataContext';
import type { PropertySortOption } from '../types/realEstate';
import {
  buildWhatsAppUrl,
  filterAndSortProperties,
  summarizeSearchCriteria,
} from '../utils/realEstateLogic';

interface PropertiesPageProps {
  onNavigate: (path: string) => void;
}

export function PropertiesPage({ onNavigate }: PropertiesPageProps) {
  const {
    siteData,
    loading,
    propertyFilters,
    setPropertyFilters,
    setContactPrefill,
  } = useSiteData();
  const [sortBy, setSortBy] = useState<PropertySortOption>('newest');

  const filteredProperties = useMemo(
    () => filterAndSortProperties(siteData.properties, propertyFilters, sortBy),
    [siteData.properties, propertyFilters, sortBy],
  );

  const searchSummary = summarizeSearchCriteria(propertyFilters);

  const handleRequestViaForm = () => {
    setContactPrefill({
      inquiryType:
        propertyFilters.purpose === 'Rent'
          ? 'Renting a Property'
          : propertyFilters.category === 'Land & Plot'
            ? 'Land Inquiry'
            : 'Buying a Property',
      subject: 'Property Search Inquiry',
      message: `Hello Simani Real Estate Services, please assist me with properties matching: ${searchSummary}.`,
    });
    onNavigate('/contact');
  };

  return (
    <div className="pt-20 bg-[#FAF8F2] min-h-screen">
      <section className="bg-[#101C32] text-[#FAF8F2] py-16 sm:py-20 border-b border-[#D6B46A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            Property Portfolio &amp; Search
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-3">
            Explore Properties &amp; Verified Inquiries
          </h1>
          <p className="text-base text-[#FAF8F2]/80 mt-4 max-w-2xl leading-relaxed">
            Filter verified listings by location, property type, purpose, and budget—or send your
            requirements directly to our team for personalized property assistance.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <PropertySearchPanel
            filters={propertyFilters}
            onChange={setPropertyFilters}
            onSearchSubmit={() => {
              // Live filtering updates automatically; scrolling gently to results improves UX
              const resultsEl = document.getElementById('property-results-anchor');
              resultsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            onReset={() => setPropertyFilters(EMPTY_PROPERTY_FILTERS)}
          />

          <div id="property-results-anchor" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#101C32]/12">
              <p className="text-sm text-[#202938]">
                {loading ? (
                  <span>Loading verified properties...</span>
                ) : (
                  <span>
                    Showing{' '}
                    <strong className="font-semibold text-[#101C32] tabular-nums">
                      {filteredProperties.length}
                    </strong>{' '}
                    verified {filteredProperties.length === 1 ? 'listing' : 'listings'}
                  </span>
                )}
              </p>

              <div className="flex items-center gap-3">
                <label htmlFor="sort-properties" className="text-xs font-semibold text-[#667085]">
                  Sort By
                </label>
                <select
                  id="sort-properties"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as PropertySortOption)}
                  className="h-10 px-3 text-sm bg-white border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
                >
                  <option value="newest">Newest Listed</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    business={siteData.business}
                    onViewDetails={(id) => onNavigate(`/properties/${id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#101C32]/12 rounded-lg p-8 sm:p-12">
                <div className="max-w-2xl space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
                    {siteData.properties.length === 0
                      ? 'Inquiry-Based Property Search'
                      : 'No Exact Filter Matches'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32]">
                    {siteData.properties.length === 0
                      ? 'Awaiting Verified Company Property Inventory'
                      : 'No Published Listings Match Your Current Filters'}
                  </h2>
                  <p className="text-sm sm:text-base text-[#202938]/85 leading-relaxed">
                    {siteData.properties.length === 0
                      ? 'Simani Real Estate Services only publishes genuine listings approved by the business owner. Send your current search criteria directly to our customer care team and we will advise you on current opportunities.'
                      : 'Try adjusting your budget, bedroom count, or location filters—or send these exact requirements directly to our team for personalized property assistance.'}
                  </p>
                  <p className="text-xs text-[#667085] pt-1">
                    Active Criteria: <span className="font-medium text-[#202938]">{searchSummary}</span>
                  </p>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(siteData.business.primaryPhoneE164, { searchSummary })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Primary ({siteData.business.primaryPhoneDisplay})</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(siteData.business.secondaryPhoneE164, {
                        searchSummary,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] border border-[#101C32]/25 hover:border-[#D6B46A] rounded transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#173B68]" />
                      <span>WhatsApp Secondary ({siteData.business.secondaryPhoneDisplay})</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleRequestViaForm}
                      className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#101C32] rounded transition-colors"
                    >
                      <span>Send via Contact Form</span>
                      <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
                    </button>
                    <a
                      href={`tel:${siteData.business.primaryPhoneE164}`}
                      className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 text-xs font-semibold text-[#173B68] hover:underline tabular-nums"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {siteData.business.primaryPhoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
