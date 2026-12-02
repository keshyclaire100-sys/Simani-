import React, { useCallback, useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Inbox,
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import type {
  ContactInquiryRecord,
  FaqItem,
  PropertyAvailability,
  PropertyCategory,
  PropertyListing,
  PropertyPurpose,
  ServiceItem,
  TestimonialItem,
} from '../types/realEstate';
import { formatCurrencyKES } from '../utils/realEstateLogic';

type AuthStatusMode = 'loading' | 'unclaimed' | 'claimed' | 'env_configured';
type OwnerTab = 'properties' | 'business' | 'services_faqs' | 'inquiries_reviews';

const EMPTY_PROPERTY_DRAFT = {
  title: '',
  location: 'Kitutu Chache North, Kenya',
  category: 'Residential Home' as PropertyCategory,
  purpose: 'Buy' as PropertyPurpose,
  priceKes: '',
  priceNote: '',
  bedrooms: '',
  bathrooms: '',
  landSize: '',
  description: '',
  featuresText: '',
  imageUrlsText: '',
  availability: 'Available' as PropertyAvailability,
  featured: true,
};

export function OwnerPortalPage() {
  const { siteData, refreshSiteData, ownerToken, setOwnerToken } = useSiteData();

  const [authMode, setAuthMode] = useState<AuthStatusMode>('loading');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<OwnerTab>('properties');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Property Editor State
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);
  const [propDraft, setPropDraft] = useState(EMPTY_PROPERTY_DRAFT);
  const [uploadedDataUrls, setUploadedDataUrls] = useState<string[]>([]);

  // Business Editor State
  const [bizForm, setBizForm] = useState(siteData.business);

  // Services & FAQs State
  const [servicesDraft, setServicesDraft] = useState<ServiceItem[]>(siteData.services);
  const [faqsDraft, setFaqsDraft] = useState<FaqItem[]>(siteData.faqs);

  // Inquiries & Testimonials State
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [testimonialsDraft, setTestimonialsDraft] = useState<TestimonialItem[]>(
    siteData.testimonials,
  );
  const [newReview, setNewReview] = useState({
    clientName: '',
    roleOrLocation: '',
    reviewText: '',
    rating: '5',
    date: '',
  });

  useEffect(() => {
    setBizForm(siteData.business);
    setServicesDraft(siteData.services);
    setFaqsDraft(siteData.faqs);
    setTestimonialsDraft(siteData.testimonials);
  }, [siteData]);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth-status')
      .then((res) => res.json())
      .then((data: { mode?: AuthStatusMode }) => {
        if (active && data.mode) setAuthMode(data.mode);
      })
      .catch(() => {
        if (active) setAuthMode('claimed');
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchOwnerInquiries = useCallback(async (token: string) => {
    try {
      const res = await fetch('/api/owner/inquiries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiries: ContactInquiryRecord[] };
        setInquiries(data.inquiries || []);
      }
    } catch {
      // Ignore network hiccup
    }
  }, []);

  useEffect(() => {
    if (ownerToken) {
      void fetchOwnerInquiries(ownerToken);
    }
  }, [ownerToken, fetchOwnerInquiries]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const endpoint = authMode === 'unclaimed' ? '/api/admin/claim' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Authentication failed.');
      }
      setOwnerToken(data.token);
      setPasscodeInput('');
      if (authMode === 'unclaimed') setAuthMode('claimed');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const authHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${ownerToken || ''}`,
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files)
      .slice(0, 4)
      .forEach((file) => {
        if (file.size > 1_500_000) {
          setErrorMessage(`"${file.name}" exceeds 1.5 MB. Please upload a smaller image.`);
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setUploadedDataUrls((prev) => [...prev, reader.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
  };

  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);

    const urlLines = propDraft.imageUrlsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: propDraft.title,
      location: propDraft.location,
      category: propDraft.category,
      purpose: propDraft.purpose,
      priceKes: propDraft.priceKes ? Number(propDraft.priceKes) : null,
      priceNote: propDraft.priceNote,
      bedrooms: propDraft.bedrooms !== '' ? Number(propDraft.bedrooms) : null,
      bathrooms: propDraft.bathrooms !== '' ? Number(propDraft.bathrooms) : null,
      landSize: propDraft.landSize,
      description: propDraft.description,
      features: propDraft.featuresText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      images: [...uploadedDataUrls, ...urlLines],
      availability: propDraft.availability,
      featured: propDraft.featured,
    };

    try {
      const url = editingPropertyId
        ? `/api/owner/properties/${editingPropertyId}`
        : '/api/owner/properties';
      const method = editingPropertyId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Failed to save property.');

      setStatusMessage(editingPropertyId ? 'Property listing updated.' : 'Property listing published.');
      setEditingPropertyId(null);
      setPropDraft(EMPTY_PROPERTY_DRAFT);
      setUploadedDataUrls([]);
      await refreshSiteData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to save property.');
    }
  };

  const handleEditProperty = (prop: PropertyListing) => {
    setEditingPropertyId(prop.id);
    const dataImages = prop.images.filter((i) => i.startsWith('data:'));
    const linkImages = prop.images.filter((i) => !i.startsWith('data:'));
    setUploadedDataUrls(dataImages);
    setPropDraft({
      title: prop.title,
      location: prop.location,
      category: prop.category,
      purpose: prop.purpose,
      priceKes: prop.priceKes !== null ? String(prop.priceKes) : '',
      priceNote: prop.priceNote || '',
      bedrooms: prop.bedrooms !== null ? String(prop.bedrooms) : '',
      bathrooms: prop.bathrooms !== null ? String(prop.bathrooms) : '',
      landSize: prop.landSize,
      description: prop.description,
      featuresText: prop.features.join(', '),
      imageUrlsText: linkImages.join('\n'),
      availability: prop.availability,
      featured: prop.featured,
    });
  };

  const handleDeleteProperty = async (id: string) => {
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/owner/properties/${id}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error('Unable to remove listing.');
      setStatusMessage('Property listing removed.');
      await refreshSiteData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleSaveBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/owner/business', {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify(bizForm),
      });
      if (!res.ok) throw new Error('Failed to update business profile.');
      setStatusMessage('Verified business details updated.');
      await refreshSiteData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const handleSaveServicesAndFaqs = async () => {
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const [srvRes, faqRes] = await Promise.all([
        fetch('/api/owner/services', {
          method: 'PUT',
          headers: authHeaders(),
          body: JSON.stringify({ services: servicesDraft }),
        }),
        fetch('/api/owner/faqs', {
          method: 'PUT',
          headers: authHeaders(),
          body: JSON.stringify({ faqs: faqsDraft }),
        }),
      ]);
      if (!srvRes.ok || !faqRes.ok) throw new Error('Unable to save services or FAQs.');
      setStatusMessage('Services and FAQs saved.');
      await refreshSiteData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Save failed.');
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.clientName.trim() || !newReview.reviewText.trim()) return;
    const nextList: TestimonialItem[] = [
      ...testimonialsDraft,
      {
        id: `test-${Date.now()}`,
        clientName: newReview.clientName.trim(),
        roleOrLocation: newReview.roleOrLocation.trim(),
        reviewText: newReview.reviewText.trim(),
        rating: newReview.rating ? Number(newReview.rating) : null,
        date: newReview.date.trim(),
        verified: true,
      },
    ];
    try {
      const res = await fetch('/api/owner/testimonials', {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ testimonials: nextList }),
      });
      if (!res.ok) throw new Error('Unable to save testimonial.');
      setNewReview({ clientName: '', roleOrLocation: '', reviewText: '', rating: '5', date: '' });
      setStatusMessage('Verified client testimonial published.');
      await refreshSiteData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save testimonial.');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    const nextList = testimonialsDraft.filter((t) => t.id !== id);
    const res = await fetch('/api/owner/testimonials', {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ testimonials: nextList }),
    });
    if (res.ok) {
      setStatusMessage('Testimonial removed.');
      await refreshSiteData();
    }
  };

  if (!ownerToken) {
    return (
      <div className="pt-28 pb-20 bg-[#FAF8F2] min-h-screen">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white border border-[#101C32]/15 rounded-lg p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-[#101C32]">
              <Lock className="w-5 h-5 text-[#D6B46A]" />
              <h1 className="font-display text-2xl font-semibold">
                {authMode === 'unclaimed' ? 'Owner Portal Setup' : 'Owner Portal Sign In'}
              </h1>
            </div>
            <p className="text-sm text-[#667085] leading-relaxed">
              {authMode === 'unclaimed'
                ? 'Set an initial owner passcode (minimum 8 characters) to manage property listings, verified business details, FAQs, and inquiries. For production, configure ADMIN_PASSCODE in server secrets.'
                : 'Enter the business owner passcode to manage Simani Real Estate Services listings and content.'}
            </p>

            {authError && (
              <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 p-3 rounded">
                {authError}
              </p>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="owner-passcode"
                  className="block text-xs font-semibold text-[#202938] mb-1.5"
                >
                  {authMode === 'unclaimed' ? 'Create Owner Passcode' : 'Owner Passcode'}
                </label>
                <input
                  id="owner-passcode"
                  type="password"
                  required
                  minLength={authMode === 'unclaimed' ? 8 : 1}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                  className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/20 rounded focus:outline-none focus:border-[#173B68]"
                />
              </div>

              <button
                type="submit"
                disabled={authSubmitting || authMode === 'loading'}
                className="w-full min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
              >
                {authSubmitting
                  ? 'Verifying...'
                  : authMode === 'unclaimed'
                    ? 'Claim Owner Access'
                    : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-[#FAF8F2] min-h-screen pb-20">
      <section className="bg-[#101C32] text-[#FAF8F2] py-10 border-b border-[#D6B46A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
              Management Console
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
              Simani Real Estate Services — Owner Portal
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setOwnerToken(null)}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-[#D6B46A]/60 text-[#FAF8F2] hover:bg-[#173B68] rounded self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4 text-[#D6B46A]" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#101C32]/12 pb-3">
          {(
            [
              { id: 'properties', label: 'Properties' },
              { id: 'business', label: 'Business Info & Story' },
              { id: 'services_faqs', label: 'Services & FAQs' },
              { id: 'inquiries_reviews', label: `Inquiries (${inquiries.length}) & Reviews` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#101C32] text-[#D6B46A]'
                  : 'bg-white border border-[#101C32]/15 text-[#202938] hover:border-[#D6B46A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {statusMessage && (
          <div className="p-4 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="p-4 rounded bg-red-50 border border-red-200 text-red-900 text-sm">
            {errorMessage}
          </div>
        )}

        {/* TAB 1: PROPERTIES */}
        {activeTab === 'properties' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveProperty}
              className="lg:col-span-6 bg-white border border-[#101C32]/12 rounded-lg p-6 space-y-4"
            >
              <h2 className="font-display text-xl font-semibold text-[#101C32]">
                {editingPropertyId ? 'Edit Property Listing' : 'Add Verified Property Listing'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Property Name *</label>
                  <input
                    type="text"
                    required
                    value={propDraft.title}
                    onChange={(e) => setPropDraft({ ...propDraft, title: e.target.value })}
                    className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={propDraft.location}
                    onChange={(e) => setPropDraft({ ...propDraft, location: e.target.value })}
                    className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Category</label>
                  <select
                    value={propDraft.category}
                    onChange={(e) =>
                      setPropDraft({ ...propDraft, category: e.target.value as PropertyCategory })
                    }
                    className="w-full h-10 px-2.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  >
                    <option value="Residential Home">Residential Home</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Commercial Property">Commercial Property</option>
                    <option value="Land & Plot">Land &amp; Plot</option>
                    <option value="Development">Development</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Purpose</label>
                  <select
                    value={propDraft.purpose}
                    onChange={(e) =>
                      setPropDraft({ ...propDraft, purpose: e.target.value as PropertyPurpose })
                    }
                    className="w-full h-10 px-2.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  >
                    <option value="Buy">Buy</option>
                    <option value="Rent">Rent</option>
                    <option value="Lease">Lease</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Availability</label>
                  <select
                    value={propDraft.availability}
                    onChange={(e) =>
                      setPropDraft({
                        ...propDraft,
                        availability: e.target.value as PropertyAvailability,
                      })
                    }
                    className="w-full h-10 px-2.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  >
                    <option value="Available">Available</option>
                    <option value="Under Offer">Under Offer</option>
                    <option value="Sold">Sold</option>
                    <option value="Leased">Leased</option>
                    <option value="Pending Verification">Pending Verification</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Price (KES)</label>
                  <input
                    type="number"
                    min="0"
                    value={propDraft.priceKes}
                    onChange={(e) => setPropDraft({ ...propDraft, priceKes: e.target.value })}
                    placeholder="Optional"
                    className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Bedrooms</label>
                  <input
                    type="number"
                    min="0"
                    value={propDraft.bedrooms}
                    onChange={(e) => setPropDraft({ ...propDraft, bedrooms: e.target.value })}
                    className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Bathrooms</label>
                  <input
                    type="number"
                    min="0"
                    value={propDraft.bathrooms}
                    onChange={(e) => setPropDraft({ ...propDraft, bathrooms: e.target.value })}
                    className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Land Size</label>
                  <input
                    type="text"
                    value={propDraft.landSize}
                    onChange={(e) => setPropDraft({ ...propDraft, landSize: e.target.value })}
                    placeholder="e.g. 0.25 Acres"
                    className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={propDraft.description}
                  onChange={(e) => setPropDraft({ ...propDraft, description: e.target.value })}
                  className="w-full p-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Features (comma-separated)
                </label>
                <input
                  type="text"
                  value={propDraft.featuresText}
                  onChange={(e) => setPropDraft({ ...propDraft, featuresText: e.target.value })}
                  placeholder="Title Deed, Borehole Water, Perimeter Wall"
                  className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Upload Property Photographs (max 1.5 MB each)
                </label>
                <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#F1F3F6] border border-[#101C32]/15 rounded cursor-pointer hover:bg-[#E8D6A8]/30">
                  <Upload className="w-4 h-4" />
                  <span>Select Images</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
                {uploadedDataUrls.length > 0 && (
                  <p className="text-xs text-[#173B68] mt-1.5">
                    {uploadedDataUrls.length} uploaded image(s) attached.{' '}
                    <button
                      type="button"
                      onClick={() => setUploadedDataUrls([])}
                      className="underline text-red-700"
                    >
                      Clear
                    </button>
                  </p>
                )}
              </div>

              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={propDraft.featured}
                  onChange={(e) => setPropDraft({ ...propDraft, featured: e.target.checked })}
                />
                <span>Feature this property on the Homepage</span>
              </label>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingPropertyId ? 'Update Listing' : 'Publish Listing'}</span>
                </button>
                {editingPropertyId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPropertyId(null);
                      setPropDraft(EMPTY_PROPERTY_DRAFT);
                      setUploadedDataUrls([]);
                    }}
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#F1F3F6] rounded"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#101C32]">
                Published Listings ({siteData.properties.length})
              </h2>
              {siteData.properties.length === 0 ? (
                <div className="bg-white border border-dashed border-[#101C32]/20 rounded-lg p-8 text-center">
                  <Building2 className="w-8 h-8 text-[#D6B46A] mx-auto mb-2" />
                  <p className="text-sm text-[#667085]">
                    No property listings published yet. Use the form on the left to add verified
                    properties.
                  </p>
                </div>
              ) : (
                siteData.properties.map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white border border-[#101C32]/12 rounded-lg p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#667085]">
                        {prop.location} · {prop.category} · {prop.availability}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#101C32] mt-1">
                        {prop.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#173B68] mt-1 tabular-nums">
                        {formatCurrencyKES(prop.priceKes, prop.priceNote)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditProperty(prop)}
                        className="px-3 py-1.5 text-xs font-semibold bg-[#F1F3F6] hover:bg-[#E8D6A8]/40 rounded"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProperty(prop.id)}
                        aria-label={`Delete ${prop.title}`}
                        className="p-2 text-red-700 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: BUSINESS INFO */}
        {activeTab === 'business' && (
          <form
            onSubmit={handleSaveBusiness}
            className="bg-white border border-[#101C32]/12 rounded-lg p-6 sm:p-8 max-w-3xl space-y-5"
          >
            <h2 className="font-display text-xl font-semibold text-[#101C32]">
              Verified Business Information &amp; Story
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Verified Business Email</label>
                <input
                  type="text"
                  value={bizForm.businessEmail}
                  onChange={(e) => setBizForm({ ...bizForm, businessEmail: e.target.value })}
                  className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Verified Operating Hours</label>
                <input
                  type="text"
                  value={bizForm.operatingHours}
                  onChange={(e) => setBizForm({ ...bizForm, operatingHours: e.target.value })}
                  className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Verified Physical Street Address or Landmark
              </label>
              <input
                type="text"
                value={bizForm.physicalAddress}
                onChange={(e) => setBizForm({ ...bizForm, physicalAddress: e.target.value })}
                className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Business Description</label>
              <textarea
                rows={3}
                value={bizForm.businessDescription}
                onChange={(e) => setBizForm({ ...bizForm, businessDescription: e.target.value })}
                className="w-full p-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Company Story (About Us)</label>
              <textarea
                rows={4}
                value={bizForm.companyStory}
                onChange={(e) => setBizForm({ ...bizForm, companyStory: e.target.value })}
                className="w-full p-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded"
            >
              <Save className="w-4 h-4" />
              <span>Save Business Details</span>
            </button>
          </form>
        )}

        {/* TAB 3: SERVICES & FAQS */}
        {activeTab === 'services_faqs' && (
          <div className="space-y-8">
            <div className="bg-white border border-[#101C32]/12 rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-semibold text-[#101C32]">
                  Editable Service Categories
                </h2>
                <button
                  type="button"
                  onClick={handleSaveServicesAndFaqs}
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Services &amp; FAQs</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {servicesDraft.map((srv, idx) => (
                  <div key={srv.id} className="p-4 bg-[#FAF8F2] border border-[#101C32]/10 rounded space-y-2">
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={srv.name}
                        onChange={(e) => {
                          const next = [...servicesDraft];
                          next[idx] = { ...srv, name: e.target.value };
                          setServicesDraft(next);
                        }}
                        className="font-semibold text-sm bg-white border border-[#101C32]/15 rounded px-2.5 py-1.5 flex-1 mr-3"
                      />
                      <label className="text-xs flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={srv.enabled}
                          onChange={(e) => {
                            const next = [...servicesDraft];
                            next[idx] = { ...srv, enabled: e.target.checked };
                            setServicesDraft(next);
                          }}
                        />
                        <span>Visible</span>
                      </label>
                    </div>
                    <textarea
                      rows={2}
                      value={srv.summary}
                      onChange={(e) => {
                        const next = [...servicesDraft];
                        next[idx] = { ...srv, summary: e.target.value };
                        setServicesDraft(next);
                      }}
                      className="w-full text-xs bg-white border border-[#101C32]/15 rounded p-2"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#101C32]/12 rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#101C32]">
                  Manage FAQs ({faqsDraft.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setFaqsDraft((prev) => [
                      ...prev,
                      {
                        id: `faq-${Date.now()}`,
                        question: 'New FAQ Question',
                        answer: 'Enter verified answer here.',
                        isPlaceholderAnswer: false,
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#173B68] text-[#FAF8F2] rounded"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
              <div className="space-y-3">
                {faqsDraft.map((faq, idx) => (
                  <div key={faq.id} className="p-4 bg-[#FAF8F2] border border-[#101C32]/10 rounded space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => {
                          const next = [...faqsDraft];
                          next[idx] = { ...faq, question: e.target.value };
                          setFaqsDraft(next);
                        }}
                        className="flex-1 text-sm font-semibold bg-white border border-[#101C32]/15 rounded px-3 py-1.5"
                      />
                      <button
                        type="button"
                        onClick={() => setFaqsDraft((prev) => prev.filter((_, i) => i !== idx))}
                        className="p-1.5 text-red-700 hover:bg-red-50 rounded"
                        aria-label={`Remove FAQ ${faq.question}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) => {
                        const next = [...faqsDraft];
                        next[idx] = {
                          ...faq,
                          answer: e.target.value,
                          isPlaceholderAnswer: false,
                        };
                        setFaqsDraft(next);
                      }}
                      className="w-full text-xs bg-white border border-[#101C32]/15 rounded p-2.5"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: INQUIRIES & REVIEWS */}
        {activeTab === 'inquiries_reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#101C32]/12 rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Inbox className="w-5 h-5 text-[#D6B46A]" />
                <h2 className="font-display text-xl font-semibold text-[#101C32]">
                  Submitted Inquiries ({inquiries.length})
                </h2>
              </div>
              {inquiries.length === 0 ? (
                <p className="text-sm text-[#667085]">No inquiries recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 bg-[#FAF8F2] border border-[#101C32]/10 rounded space-y-1.5 text-sm"
                    >
                      <p className="text-xs text-[#667085]">
                        {inq.id} · {inq.inquiryType} · {new Date(inq.createdAt).toLocaleString()}
                      </p>
                      <p className="font-semibold text-[#101C32]">
                        {inq.fullName} ({inq.phone} · {inq.email})
                      </p>
                      {inq.propertyOfInterest && (
                        <p className="text-xs text-[#173B68]">
                          Property: {inq.propertyOfInterest}
                        </p>
                      )}
                      <p className="font-medium text-[#202938]">{inq.subject}</p>
                      <p className="text-xs text-[#202938]/85">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white border border-[#101C32]/12 rounded-lg p-6 space-y-5">
              <h2 className="font-display text-xl font-semibold text-[#101C32]">
                Publish Authentic Client Review
              </h2>
              <form onSubmit={handleAddTestimonial} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Client Name"
                  value={newReview.clientName}
                  onChange={(e) => setNewReview({ ...newReview, clientName: e.target.value })}
                  className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                />
                <input
                  type="text"
                  placeholder="Role or Location (optional)"
                  value={newReview.roleOrLocation}
                  onChange={(e) => setNewReview({ ...newReview, roleOrLocation: e.target.value })}
                  className="w-full h-10 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Authentic client feedback..."
                  value={newReview.reviewText}
                  onChange={(e) => setNewReview({ ...newReview, reviewText: e.target.value })}
                  className="w-full p-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded"
                />
                <button
                  type="submit"
                  className="w-full min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded"
                >
                  Publish Verified Testimonial
                </button>
              </form>

              {testimonialsDraft.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-[#101C32]/10">
                  {testimonialsDraft.map((t) => (
                    <div
                      key={t.id}
                      className="p-3 bg-[#FAF8F2] rounded flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#101C32]">{t.clientName}</p>
                        <p className="text-[#202938]/80 mt-0.5">{t.reviewText}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteTestimonial(t.id)}
                        className="text-red-700 p-1"
                        aria-label={`Remove review by ${t.clientName}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
