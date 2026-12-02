import React from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import {
  ABOUT_SHOWCASE_IMAGE_URL,
  RESIDENTIAL_IMAGE_URL,
} from '../data/defaultSiteData';
import { buildWhatsAppUrl } from '../utils/realEstateLogic';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const CORE_VALUES = [
  {
    title: 'Trust & Transparency',
    description:
      'Every property conversation starts with clear, accurate information—never overstated claims or hidden assumptions.',
  },
  {
    title: 'Client-Centered Advisory',
    description:
      'We listen carefully to your residential, commercial, or land goals so guidance reflects your actual timeline and budget.',
  },
  {
    title: 'Local Grounding',
    description:
      'Operating from Kitutu Chache North, Kenya, we provide accessible support grounded in respect for local communities and property holders.',
  },
  {
    title: 'Accountable Communication',
    description:
      'Accessible through two verified phone lines and WhatsApp contacts for responsive, courteous customer care.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { siteData } = useSiteData();
  const { business } = siteData;

  return (
    <div className="pt-20 bg-[#FAF8F2]">
      {/* Page Banner */}
      <section className="bg-[#101C32] text-[#FAF8F2] py-16 sm:py-20 border-b border-[#D6B46A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            About Simani Real Estate Services
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-3 max-w-3xl leading-tight">
            Professional Real Estate Assistance Built on Integrity and Care
          </h1>
          <p className="text-base text-[#FAF8F2]/80 mt-4 max-w-2xl leading-relaxed">
            Serving clients from {business.location} with transparent guidance across property
            inquiries, viewings, and client support.
          </p>
        </div>
      </section>

      {/* Who We Are + Company Story */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-white border border-[#101C32]/10 rounded-lg p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
                01. Who We Are
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32] mt-2">
                {business.businessName}
              </h2>
              <p className="text-sm sm:text-base text-[#202938]/85 mt-3 leading-relaxed">
                {business.businessDescription}
              </p>
              <p className="text-xs text-[#667085] mt-4">
                Location: {business.location} · Primary Contact: {business.primaryPhoneDisplay} ·
                Secondary Contact: {business.secondaryPhoneDisplay}
              </p>
            </div>

            <div className="bg-white border border-[#101C32]/10 rounded-lg p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
                02. Our Company Story
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#101C32] mt-2">
                Founding Background &amp; Journey
              </h2>
              <p className="text-sm text-[#202938]/85 mt-3 leading-relaxed">
                {business.companyStory}
              </p>
              <p className="text-xs text-[#667085] mt-4">
                Note: This section is structured for the business owner to publish verified company
                history and leadership background via the Owner Portal.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="h-72 sm:h-80 rounded-lg overflow-hidden border border-[#101C32]/10">
              <ResilientImage
                src={ABOUT_SHOWCASE_IMAGE_URL}
                alt="Luxury interior foyer with beveled mirror wall and chandelier — Simani Real Estate Services"
                fallbackTitle="Simani Real Estate Services"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="h-64 sm:h-72 rounded-lg overflow-hidden border border-[#101C32]/10">
              <ResilientImage
                src={RESIDENTIAL_IMAGE_URL}
                alt="Two-story residential villa exterior with fluted entrance columns — Simani Real Estate Services"
                fallbackTitle="Kitutu Chache North, Kenya"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white border-y border-[#101C32]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#FAF8F2] border border-[#101C32]/10 rounded-lg p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
              03. Our Mission
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32] mt-2">
              Connecting People With Honest Property Guidance
            </h2>
            <p className="text-sm sm:text-base text-[#202938]/85 mt-3 leading-relaxed">
              To simplify property exploration by providing attentive customer support, verified
              communication, and dependable real estate assistance tailored to every client&apos;s
              requirements.
            </p>
          </div>

          <div className="bg-[#101C32] text-[#FAF8F2] rounded-lg p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B46A]">
              04. Our Vision
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-2">
              A Trusted Standard for Real Estate Services
            </h2>
            <p className="text-sm sm:text-base text-[#FAF8F2]/85 mt-3 leading-relaxed">
              To be recognized as a dependable, client-first real estate partner in Kitutu Chache
              North and across Kenya—known for straightforward guidance, accessibility, and lasting
              client confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
              05. Our Core Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C32] mt-2">
              Principles That Shape Every Interaction
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white border border-[#101C32]/10 rounded-lg p-7"
              >
                <h3 className="font-display text-xl font-semibold text-[#101C32]">{val.title}</h3>
                <p className="text-sm text-[#202938]/85 mt-2 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do & Commitment to Clients */}
      <section className="bg-white border-t border-[#101C32]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
              06. What We Do
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32]">
              Tailored Real Estate Support Across Categories
            </h2>
            <p className="text-sm sm:text-base text-[#202938]/85 leading-relaxed">
              We facilitate property inquiries, assist clients seeking residential homes, rentals,
              commercial premises, and land or plot opportunities, and coordinate direct follow-up
              with our team. Specific service categories remain editable until finalized by the
              business owner.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#173B68] hover:text-[#101C32]"
            >
              <span>View Editable Service Categories</span>
              <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
              07. Our Commitment to Clients
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32]">
              Accessible, Respectful &amp; Responsive Care
            </h2>
            <p className="text-sm sm:text-base text-[#202938]/85 leading-relaxed">
              Whether you call, message us on WhatsApp, or write through our online form, your
              inquiry receives direct attention. We never publish unverified pricing or misleading
              property claims.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(business.primaryPhoneE164)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Our Team</span>
              </a>
              <a
                href={`tel:${business.primaryPhoneE164}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#101C32] hover:bg-[#173B68] rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6B46A]" />
                <span>Call {business.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
