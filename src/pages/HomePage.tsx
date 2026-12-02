import React from 'react';
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Phone,
  Search,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PropertyCard } from '../components/PropertyCard';
import { PropertySearchPanel } from '../components/PropertySearchPanel';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import {
  ABOUT_SHOWCASE_IMAGE_URL,
  HERO_IMAGE_URL,
} from '../data/defaultSiteData';
import {
  buildWhatsAppUrl,
  summarizeSearchCriteria,
} from '../utils/realEstateLogic';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const SERVICE_VALUES = [
  {
    number: '01',
    title: 'Professional Assistance',
    description:
      'Structured, attentive guidance for residential, commercial, and land inquiries tailored to your practical requirements.',
  },
  {
    number: '02',
    title: 'Customer-Focused Service',
    description:
      'Every inquiry is handled with care, listening closely to your goals before recommending next steps.',
  },
  {
    number: '03',
    title: 'Property Guidance',
    description:
      'Clear orientation on property options, regional context in Kitutu Chache North, and viewing arrangements.',
  },
  {
    number: '04',
    title: 'Transparent Communication',
    description:
      'Direct, honest updates regarding availability, pricing verification, and documentation expectations.',
  },
  {
    number: '05',
    title: 'Commitment to Customer Satisfaction',
    description:
      'Consistent follow-through from your first message or telephone call through property viewing and inquiry resolution.',
  },
  {
    number: '06',
    title: 'Reliable Support',
    description:
      'Accessible customer care across two official telephone lines and WhatsApp contacts whenever you need assistance.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const {
    siteData,
    propertyFilters,
    setPropertyFilters,
    setContactPrefill,
  } = useSiteData();
  const { business, properties, testimonials } = siteData;

  const featuredProperties = properties.filter((p) => p.featured).slice(0, 3);
  const showcaseProperties =
    featuredProperties.length > 0 ? featuredProperties : properties.slice(0, 3);

  const searchSummary = summarizeSearchCriteria(propertyFilters);

  const handleInquiryFromSearch = () => {
    setContactPrefill({
      inquiryType:
        propertyFilters.purpose === 'Rent'
          ? 'Renting a Property'
          : propertyFilters.category === 'Land & Plot'
            ? 'Land Inquiry'
            : 'Buying a Property',
      subject: 'Personalized Property Search Request',
      message: `I would like assistance finding a property with these criteria: ${searchSummary}.`,
    });
    onNavigate('/contact');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center bg-[#101C32] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE_URL}
            alt="Contemporary stone-accented residence with black shingled roof and paved forecourt — Simani Real Estate Services showcase"
            fallbackTitle="SIMANI REAL ESTATE SERVICES"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101C32]/90 via-[#101C32]/70 to-[#101C32]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101C32]/85 via-transparent to-[#101C32]/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#D6B46A]">
              Kitutu Chache North, Kenya
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-[#FAF8F2] leading-[1.1] mt-4">
              FIND YOUR PLACE. DISCOVER YOUR POSSIBILITIES.
            </h1>
            <p className="font-display text-lg sm:text-xl text-[#E8D6A8] mt-5 leading-relaxed">
              Welcome to Simani Real Estate Services — connecting you with property opportunities
              and professional real estate assistance.
            </p>
            <p className="text-sm sm:text-base text-[#FAF8F2]/85 mt-4 leading-relaxed max-w-2xl">
              Whether you are exploring property opportunities, searching for your next home or
              seeking professional real estate assistance, let us help you take the next step.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/properties')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors whitespace-nowrap"
              >
                <span>EXPLORE PROPERTIES</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68]/80 hover:bg-[#173B68] border border-[#D6B46A]/65 rounded transition-colors whitespace-nowrap"
              >
                <span>CONTACT OUR TEAM</span>
              </button>
            </div>

            <p className="mt-6 text-xs text-[#FAF8F2]/70">
              Featured property showcase photography. Active verified listings with confirmed pricing
              and terms appear exclusively under Properties once published by Simani Real Estate
              Services.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#property-search"
          aria-label="Scroll to property search"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#E8D6A8] hover:text-[#FAF8F2] transition-colors"
        >
          <span className="text-[11px] uppercase tracking-[0.2em]">Explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </section>

      {/* 2. PROPERTY SEARCH & FEATURED / INQUIRY-BASED SHOWCASE */}
      <section id="property-search" className="bg-[#FAF8F2] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173B68]">
              Property Search
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C32] mt-2">
              Search Available Opportunities or Request Tailored Assistance
            </h2>
          </div>

          <PropertySearchPanel
            filters={propertyFilters}
            onChange={setPropertyFilters}
            onSearchSubmit={() => onNavigate('/properties')}
            compact
          />

          <div className="mt-14">
            {showcaseProperties.length > 0 ? (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173B68]">
                      Featured Properties
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32] mt-1">
                      Verified Company Listings
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/properties')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#173B68] hover:text-[#101C32] transition-colors"
                  >
                    <span>Browse All Properties</span>
                    <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {showcaseProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      business={business}
                      onViewDetails={(id) => onNavigate(`/properties/${id}`)}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-[#101C32]/12 rounded-lg p-8 sm:p-10 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
                      <Search className="w-4 h-4 text-[#D6B46A]" />
                      <span>Inquiry-Based Property Search</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32]">
                      Verified Property Inventory Is Published Upon Owner Confirmation
                    </h3>
                    <p className="text-sm sm:text-base text-[#202938]/85 leading-relaxed">
                      Simani Real Estate Services never displays fabricated listings or
                      unverified prices. Use the filters above to specify your criteria, and our
                      team will personally assist you with verified property opportunities matching
                      your requirements.
                    </p>
                    <p className="text-xs text-[#667085] pt-1">
                      Selected Search Criteria: <span className="font-medium text-[#202938]">{searchSummary}</span>
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-3">
                    <a
                      href={buildWhatsAppUrl(business.primaryPhoneE164, { searchSummary })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Search Criteria via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleInquiryFromSearch}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#101C32] rounded transition-colors"
                    >
                      <span>Submit Search Request Form</span>
                      <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. INTRODUCTION TO SIMANI */}
      <section className="bg-white border-y border-[#101C32]/10 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] max-h-[520px] rounded-lg overflow-hidden border border-[#101C32]/12">
                <ResilientImage
                  src={ABOUT_SHOWCASE_IMAGE_URL}
                  alt="Luxury interior foyer with beveled mirror wall, gold chandelier, and marble finishes — Simani Real Estate Services"
                  fallbackTitle="Simani Real Estate Services"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173B68]">
                About Simani Real Estate Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C32] leading-tight">
                Dedicated Real Estate Support Rooted in Trust and Clarity
              </h2>
              <p className="text-base text-[#202938]/85 leading-relaxed">
                {business.businessDescription}
              </p>
              <p className="text-sm text-[#667085] leading-relaxed">
                Based in {business.location}, our team is reachable directly on{' '}
                <a
                  href={`tel:${business.primaryPhoneE164}`}
                  className="font-semibold text-[#173B68] hover:underline tabular-nums"
                >
                  {business.primaryPhoneDisplay}
                </a>{' '}
                and{' '}
                <a
                  href={`tel:${business.secondaryPhoneE164}`}
                  className="font-semibold text-[#173B68] hover:underline tabular-nums"
                >
                  {business.secondaryPhoneDisplay}
                </a>{' '}
                to help clients navigate residential, commercial, and land inquiries with
                confidence.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#101C32] hover:bg-[#173B68] rounded transition-colors"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#101C32] border border-[#101C32]/25 hover:border-[#D6B46A] rounded transition-colors"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bg-[#FAF8F2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173B68]">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C32] mt-2">
              Service Values Guided by Integrity and Client Care
            </h2>
            <p className="text-sm text-[#667085] mt-3 leading-relaxed">
              Editable service commitments representing how Simani Real Estate Services approaches
              client inquiries and property guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_VALUES.map((item) => (
              <div
                key={item.number}
                className="bg-white border border-[#101C32]/10 rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-2xl font-semibold text-[#D6B46A] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#101C32] mt-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#202938]/85 mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS */}
      <section className="bg-white border-t border-[#101C32]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173B68]">
              Client Feedback
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C32] mt-2">
              Client Testimonials
            </h2>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <article
                  key={t.id}
                  className="bg-[#FAF8F2] border border-[#101C32]/10 rounded-lg p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#667085]">
                      {[
                        t.rating ? `${t.rating}/5 Rating` : null,
                        t.date || null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                    <p className="text-sm text-[#202938] mt-3 leading-relaxed">
                      &ldquo;{t.reviewText}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#101C32]/10">
                    <p className="font-display text-base font-semibold text-[#101C32]">
                      {t.clientName}
                    </p>
                    {t.roleOrLocation && (
                      <p className="text-xs text-[#667085] mt-0.5">{t.roleOrLocation}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((slot) => (
                <div
                  key={slot}
                  className="bg-[#FAF8F2] border border-dashed border-[#101C32]/20 rounded-lg p-7"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#173B68]">
                    Editable Client Review Placeholder #{slot}
                  </p>
                  <p className="text-sm text-[#202938]/80 mt-3 leading-relaxed">
                    [INSERT AUTHENTIC CLIENT FEEDBACK — Simani Real Estate Services does not
                    display fabricated testimonials, names, or ratings. Verified client reviews can
                    be published through the Owner Portal.]
                  </p>
                  <p className="text-xs text-[#667085] mt-4">
                    Verified Client Name · Date Pending Publication
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="bg-[#101C32] text-[#FAF8F2] py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            Simani Real Estate Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            YOUR NEXT PROPERTY JOURNEY STARTS HERE.
          </h2>
          <p className="text-base text-[#FAF8F2]/85 mt-4 max-w-2xl mx-auto leading-relaxed">
            Let Simani Real Estate Services help you explore your property options. Reach out to our
            team today.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={buildWhatsAppUrl(business.primaryPhoneE164)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#173B68]/80 border border-[#D6B46A]/50 rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D6B46A]" />
              <span>Chat on WhatsApp ({business.primaryPhoneDisplay})</span>
            </a>

            <a
              href={`tel:${business.primaryPhoneE164}`}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FAF8F2] border border-[#FAF8F2]/30 hover:border-[#D6B46A] rounded transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D6B46A]" />
              <span>Call Us Now ({business.primaryPhoneDisplay})</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
