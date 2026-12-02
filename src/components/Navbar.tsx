import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Properties', path: '/properties' },
  { label: 'Our Services', path: '/services' },
  { label: 'Property Gallery', path: '/gallery' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact Us', path: '/contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const { siteData } = useSiteData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = currentPath === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const solidBackground = !isHome || scrolled || mobileOpen;

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        solidBackground
          ? 'bg-[#101C32]/95 backdrop-blur-md border-b border-[#D6B46A]/25 shadow-sm'
          : 'bg-gradient-to-b from-[#101C32]/85 via-[#101C32]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-sm sm:text-base xl:text-lg font-semibold tracking-wider text-[#FAF8F2] hover:text-[#E8D6A8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded"
        >
          SIMANI REAL ESTATE SERVICES
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded ${
                  isActive ? 'text-[#D6B46A]' : 'text-[#FAF8F2]/90 hover:text-[#E8D6A8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D6B46A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href="/properties"
            onClick={(e) => handleLinkClick(e, '/properties')}
            className="px-3.5 py-2 text-[11px] xl:text-xs font-semibold tracking-wider uppercase text-[#FAF8F2] border border-[#D6B46A]/65 hover:border-[#D6B46A] hover:bg-[#173B68] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
          >
            EXPLORE PROPERTIES
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="px-4 py-2 text-[11px] xl:text-xs font-semibold tracking-wider uppercase text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            CONTACT US
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded text-[#FAF8F2] hover:bg-[#173B68] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-[#101C32] border-t border-[#D6B46A]/20 ${
          mobileOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center min-h-[44px] px-3 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#173B68] text-[#D6B46A]'
                    : 'text-[#FAF8F2]/90 hover:bg-[#173B68]/60 hover:text-[#FAF8F2]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-3 border-t border-[#D6B46A]/20 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href="/properties"
              onClick={(e) => handleLinkClick(e, '/properties')}
              className="flex items-center justify-center min-h-[44px] px-4 text-xs font-semibold tracking-wider uppercase text-[#FAF8F2] border border-[#D6B46A]/65 rounded hover:bg-[#173B68] transition-colors"
            >
              EXPLORE PROPERTIES
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="flex items-center justify-center min-h-[44px] px-4 text-xs font-semibold tracking-wider uppercase text-[#101C32] bg-[#D6B46A] rounded hover:bg-[#E8D6A8] transition-colors"
            >
              CONTACT US
            </a>
          </div>
          <div className="pt-3 flex flex-wrap items-center gap-4 text-xs text-[#E8D6A8]">
            <a
              href={`tel:${siteData.business.primaryPhoneE164}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] hover:text-white"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B46A]" />
              <span>{siteData.business.primaryPhoneDisplay}</span>
            </a>
            <a
              href={`tel:${siteData.business.secondaryPhoneE164}`}
              className="inline-flex items-center gap-1.5 min-h-[40px] hover:text-white"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B46A]" />
              <span>{siteData.business.secondaryPhoneDisplay}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
