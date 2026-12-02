import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const { siteData } = useSiteData();
  const { business } = siteData;
  const isPrivacy = mode === 'privacy';

  return (
    <div className="pt-20 bg-[#FAF8F2] min-h-screen">
      <section className="bg-[#101C32] text-[#FAF8F2] py-14 border-b border-[#D6B46A]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            {business.businessName}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 bg-white border border-[#101C32]/12 rounded-lg p-7 sm:p-10">
          {isPrivacy ? (
            <>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                Simani Real Estate Services (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
                &ldquo;us&rdquo;), operating in {business.location}, respects your privacy and
                handles inquiry details submitted through this website solely for responding to your
                property and customer care requests.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#101C32] pt-2">
                1. Information You Provide
              </h2>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                When you submit the Contact Us form, we collect your full name, telephone number,
                email address, inquiry type, subject, and message so our team can respond to your
                request.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#101C32] pt-2">
                2. Direct Telephone &amp; WhatsApp Links
              </h2>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                Selecting a WhatsApp or telephone link initiates direct communication via WhatsApp
                or your device&apos;s phone dialer to our official numbers (
                {business.primaryPhoneDisplay} and {business.secondaryPhoneDisplay}).
              </p>
              <h2 className="font-display text-xl font-semibold text-[#101C32] pt-2">
                3. Contact for Privacy Questions
              </h2>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                For questions or removal requests regarding submitted inquiries, please call{' '}
                {business.primaryPhoneDisplay} or {business.secondaryPhoneDisplay}. Verified email:{' '}
                {business.businessEmail}.
              </p>
            </>
          ) : (
            <>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                By accessing the website of {business.businessName} ({business.location}), you agree
                to these Terms and Conditions.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#101C32] pt-2">
                1. Property Listings &amp; Showcase Media
              </h2>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                Property photographs and walkthrough videos displayed in the gallery showcase real
                architectural exteriors, interiors, and spaces, and do not constitute an active
                priced offer unless explicitly published under our verified Properties directory. All
                property availability, pricing, and terms are subject to confirmation directly with
                Simani Real Estate Services.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#101C32] pt-2">
                2. Service Categories
              </h2>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                Service descriptions displayed on this site serve as an overview of real estate
                assistance and may be updated by the business owner at any time.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#101C32] pt-2">
                3. Official Contact Channels
              </h2>
              <p className="text-sm text-[#202938]/85 leading-relaxed">
                Always verify property inquiries directly through our official numbers:{' '}
                {business.primaryPhoneDisplay} or {business.secondaryPhoneDisplay}.
              </p>
            </>
          )}

          <div className="pt-4 border-t border-[#101C32]/10">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#173B68] hover:text-[#101C32]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
