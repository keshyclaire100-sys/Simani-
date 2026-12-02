import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl } from '../utils/realEstateLogic';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { siteData } = useSiteData();
  const { business } = siteData;
  const currentYear = new Date().getFullYear();

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const hasSocials =
    Boolean(business.socialLinks?.facebook) ||
    Boolean(business.socialLinks?.instagram) ||
    Boolean(business.socialLinks?.linkedin);

  return (
    <footer className="bg-[#101C32] text-[#FAF8F2] border-t border-[#D6B46A]/30">
      <div className="h-1 w-full gold-accent-bar" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#FAF8F2]">
              {business.businessName}
            </h2>
            <p className="text-sm leading-relaxed text-[#FAF8F2]/80 max-w-md">
              {business.businessDescription}
            </p>
            <div className="pt-2 flex items-start gap-2.5 text-sm text-[#E8D6A8]">
              <MapPin className="w-4 h-4 mt-0.5 text-[#D6B46A] shrink-0" />
              <div>
                <p>{business.location}</p>
                <p className="text-xs text-[#FAF8F2]/65 mt-0.5">{business.physicalAddress}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-base font-medium text-[#D6B46A]">Quick Links</h3>
            <ul className="space-y-2 text-sm text-[#FAF8F2]/85">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Properties', path: '/properties' },
                { label: 'Our Services', path: '/services' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNav(e, link.path)}
                    className="inline-block py-0.5 hover:text-[#D6B46A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-base font-medium text-[#D6B46A]">
              Direct Contact &amp; WhatsApp
            </h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${business.primaryPhoneE164}`}
                  className="inline-flex items-center gap-2 text-[#FAF8F2] hover:text-[#D6B46A] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D6B46A]" />
                  <span>Primary: {business.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(business.primaryPhoneE164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8D6A8] underline underline-offset-4 hover:text-white"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D6B46A]" />
                  <span>WhatsApp Primary</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${business.secondaryPhoneE164}`}
                  className="inline-flex items-center gap-2 text-[#FAF8F2] hover:text-[#D6B46A] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D6B46A]" />
                  <span>Secondary: {business.secondaryPhoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(business.secondaryPhoneE164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8D6A8] underline underline-offset-4 hover:text-white"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D6B46A]" />
                  <span>WhatsApp Secondary</span>
                </a>
              </div>

              <p className="text-xs text-[#FAF8F2]/70 pt-1">
                Email: {business.businessEmail}
              </p>
              <p className="text-xs text-[#FAF8F2]/70">
                Operating Hours: {business.operatingHours}
              </p>
            </div>

            {hasSocials && (
              <div className="pt-2 flex items-center gap-4 text-xs text-[#E8D6A8]">
                {business.socialLinks.facebook && (
                  <a
                    href={business.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    Facebook
                  </a>
                )}
                {business.socialLinks.instagram && (
                  <a
                    href={business.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    Instagram
                  </a>
                )}
                {business.socialLinks.linkedin && (
                  <a
                    href={business.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#FAF8F2]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F2]/70">
          <p>&copy; {currentYear} Simani Real Estate Services. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={(e) => handleNav(e, '/privacy-policy')}
              className="hover:text-[#D6B46A] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleNav(e, '/terms')}
              className="hover:text-[#D6B46A] transition-colors"
            >
              Terms and Conditions
            </a>
            <a
              href="/owner"
              onClick={(e) => handleNav(e, '/owner')}
              className="text-[#FAF8F2]/50 hover:text-[#D6B46A] transition-colors"
            >
              Owner Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
