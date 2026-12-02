import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData';
import type { PropertyFilterCriteria, SiteDataPayload } from '../types/realEstate';

export const EMPTY_PROPERTY_FILTERS: PropertyFilterCriteria = {
  location: '',
  category: 'All',
  purpose: 'All',
  minBudget: '',
  maxBudget: '',
  bedrooms: 'Any',
  searchQuery: '',
};

interface ContactPrefillState {
  inquiryType?: string;
  propertyOfInterest?: string;
  subject?: string;
  message?: string;
}

interface SiteDataContextValue {
  siteData: SiteDataPayload;
  loading: boolean;
  error: string | null;
  refreshSiteData: () => Promise<void>;
  propertyFilters: PropertyFilterCriteria;
  setPropertyFilters: React.Dispatch<React.SetStateAction<PropertyFilterCriteria>>;
  contactPrefill: ContactPrefillState;
  setContactPrefill: React.Dispatch<React.SetStateAction<ContactPrefillState>>;
  ownerToken: string | null;
  setOwnerToken: React.Dispatch<React.SetStateAction<string | null>>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [siteData, setSiteData] = useState<SiteDataPayload>(DEFAULT_SITE_DATA);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [propertyFilters, setPropertyFilters] =
    useState<PropertyFilterCriteria>(EMPTY_PROPERTY_FILTERS);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefillState>({});
  const [ownerToken, setOwnerToken] = useState<string | null>(null);

  const refreshSiteData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/site-data');
      if (!response.ok) {
        throw new Error(`Unable to load site data (HTTP ${response.status}).`);
      }
      const payload = (await response.json()) as SiteDataPayload;
      setSiteData(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{
        siteData,
        loading,
        error,
        refreshSiteData,
        propertyFilters,
        setPropertyFilters,
        contactPrefill,
        setContactPrefill,
        ownerToken,
        setOwnerToken,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
