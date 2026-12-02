/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SiteDataProvider } from './context/SiteDataContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { OwnerPortalPage } from './pages/OwnerPortalPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { applyPageSeo } from './utils/seo';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  return rawPath.replace(/\/+$/, '') || '/';
}

function getSeoForPath(path: string) {
  if (path === '/about') {
    return {
      title: 'About Us | Simani Real Estate Services',
      description:
        'Learn about Simani Real Estate Services in Kitutu Chache North, Kenya — our mission, vision, values, and commitment to clients.',
      path,
    };
  }
  if (path === '/properties') {
    return {
      title: 'Properties & Search | Simani Real Estate Services',
      description:
        'Browse verified property listings in Kenya or submit your property search criteria directly to Simani Real Estate Services.',
      path,
    };
  }
  if (path.startsWith('/properties/')) {
    return {
      title: 'Property Details | Simani Real Estate Services',
      description:
        'View verified property details, specifications, and inquire directly via WhatsApp with Simani Real Estate Services.',
      path,
    };
  }
  if (path === '/services') {
    return {
      title: 'Our Real Estate Services | Simani Real Estate Services',
      description:
        'Explore residential, commercial, land & plot, search assistance, management, and consultation services at Simani Real Estate Services.',
      path,
    };
  }
  if (path === '/gallery') {
    return {
      title: 'Property Gallery | Simani Real Estate Services',
      description:
        'Explore our architectural and property gallery showcasing residential, commercial, apartment, and highland visuals.',
      path,
    };
  }
  if (path === '/faqs') {
    return {
      title: 'FAQs | Simani Real Estate Services',
      description:
        'Answers to frequently asked questions about Simani Real Estate Services in Kitutu Chache North, Kenya.',
      path,
    };
  }
  if (path === '/contact') {
    return {
      title: 'Contact Us & Customer Care | Simani Real Estate Services',
      description:
        'Contact Simani Real Estate Services in Kitutu Chache North, Kenya via 0713334973, 0715195852, WhatsApp, or our inquiry form.',
      path,
    };
  }
  if (path === '/privacy-policy') {
    return {
      title: 'Privacy Policy | Simani Real Estate Services',
      description: 'Privacy policy for Simani Real Estate Services.',
      path,
    };
  }
  if (path === '/terms') {
    return {
      title: 'Terms and Conditions | Simani Real Estate Services',
      description: 'Terms and conditions for Simani Real Estate Services.',
      path,
    };
  }
  if (path === '/owner') {
    return {
      title: 'Owner Portal | Simani Real Estate Services',
      description: 'Protected property and business management portal.',
      path,
    };
  }
  return {
    title: 'Simani Real Estate Services | Kitutu Chache North, Kenya',
    description:
      'Connecting you with property opportunities and professional real estate assistance in Kitutu Chache North, Kenya.',
    path: '/',
  };
}

function AppShell() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );

  const navigate = useCallback((targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    applyPageSeo(getSeoForPath(currentPath));
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') return <HomePage onNavigate={navigate} />;
    if (currentPath === '/about') return <AboutPage onNavigate={navigate} />;
    if (currentPath === '/properties') return <PropertiesPage onNavigate={navigate} />;
    if (currentPath.startsWith('/properties/')) {
      const id = decodeURIComponent(currentPath.slice('/properties/'.length));
      return <PropertyDetailPage propertyId={id} onNavigate={navigate} />;
    }
    if (currentPath === '/services') return <ServicesPage onNavigate={navigate} />;
    if (currentPath === '/gallery') return <GalleryPage />;
    if (currentPath === '/faqs') return <FaqsPage onNavigate={navigate} />;
    if (currentPath === '/contact') return <ContactPage />;
    if (currentPath === '/privacy-policy') return <LegalPage mode="privacy" onNavigate={navigate} />;
    if (currentPath === '/terms') return <LegalPage mode="terms" onNavigate={navigate} />;
    if (currentPath === '/owner') return <OwnerPortalPage />;
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#202938]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      {currentPath !== '/owner' && <FloatingWhatsApp />}
    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <AppShell />
    </SiteDataProvider>
  );
}
