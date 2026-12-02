import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import type { ContactInquiryInput, InquiryType } from '../types/realEstate';
import { buildWhatsAppUrl, validateContactForm } from '../utils/realEstateLogic';

const INQUIRY_TYPES: InquiryType[] = [
  'Buying a Property',
  'Renting a Property',
  'Selling a Property',
  'Land Inquiry',
  'Property Management',
  'General Inquiry',
  'Other',
];

export function ContactPage() {
  const { siteData, contactPrefill, setContactPrefill } = useSiteData();
  const { business } = siteData;

  const [form, setForm] = useState<ContactInquiryInput>({
    fullName: '',
    phone: '',
    email: '',
    inquiryType: 'Buying a Property',
    propertyOfInterest: '',
    subject: '',
    message: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactInquiryInput, string>>>(
    {},
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<{
    id: string;
    deliveryMode: 'portal_recorded' | 'webhook_forwarded';
  } | null>(null);

  useEffect(() => {
    if (
      contactPrefill.inquiryType ||
      contactPrefill.propertyOfInterest ||
      contactPrefill.subject ||
      contactPrefill.message
    ) {
      setForm((prev) => ({
        ...prev,
        inquiryType: (contactPrefill.inquiryType as InquiryType) || prev.inquiryType,
        propertyOfInterest: contactPrefill.propertyOfInterest ?? prev.propertyOfInterest,
        subject: contactPrefill.subject ?? prev.subject,
        message: contactPrefill.message ?? prev.message,
      }));
      setContactPrefill({});
    }
  }, [contactPrefill, setContactPrefill]);

  const handleFieldChange = <K extends keyof ContactInquiryInput>(
    key: K,
    value: ContactInquiryInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const check = validateContactForm(form);
    if (!check.valid) {
      setFieldErrors(check.errors);
      setSubmitError('Please review the highlighted fields before sending your message.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        deliveryMode?: 'portal_recorded' | 'webhook_forwarded';
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactInquiryInput, string>>;
      };

      if (!response.ok || !data.ok || !data.id) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        throw new Error(data.error || 'Unable to submit inquiry at this time.');
      }

      setSubmitSuccess({
        id: data.id,
        deliveryMode: data.deliveryMode || 'portal_recorded',
      });
      setForm({
        fullName: '',
        phone: '',
        email: '',
        inquiryType: 'Buying a Property',
        propertyOfInterest: '',
        subject: '',
        message: '',
      });
      setFieldErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred. Please contact us directly via WhatsApp or telephone.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const directionsQuery =
    business.physicalAddress && !business.physicalAddress.startsWith('[INSERT')
      ? `${business.physicalAddress}, ${business.location}`
      : business.location;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(directionsQuery)}`;

  return (
    <div className="pt-20 bg-[#FAF8F2] min-h-screen">
      {/* Header */}
      <section className="bg-[#101C32] text-[#FAF8F2] py-16 sm:py-20 border-b border-[#D6B46A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            Customer Care &amp; Contact Us
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-3 max-w-4xl leading-tight">
            WE&apos;RE HERE TO HELP YOU FIND THE RIGHT PROPERTY OPPORTUNITY.
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F2]/85 mt-4 max-w-2xl leading-relaxed">
            Our team is available to assist with property inquiries, service information and general
            customer support. Reach out to Simani Real Estate Services through either of our
            official contact numbers.
          </p>
        </div>
      </section>

      {/* Customer Care Direct Channels */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Direct Telephone Calling */}
            <div className="bg-white border border-[#101C32]/12 rounded-lg p-7 space-y-4 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#173B68]">
                <Phone className="w-5 h-5 text-[#D6B46A]" />
                <h2 className="font-display text-xl font-semibold text-[#101C32]">
                  Call Customer Care
                </h2>
              </div>
              <p className="text-sm text-[#667085] leading-relaxed">
                Speak directly with Simani Real Estate Services using either verified Kenyan
                telephone line.
              </p>
              <div className="space-y-2.5 pt-1">
                <a
                  href={`tel:${business.primaryPhoneE164}`}
                  className="flex items-center justify-between gap-3 w-full min-h-[46px] px-4 py-2.5 bg-[#101C32] hover:bg-[#173B68] text-[#FAF8F2] rounded transition-colors text-xs sm:text-sm font-medium"
                >
                  <span className="whitespace-nowrap">Call Our Primary Line</span>
                  <span className="text-[#D6B46A] tabular-nums shrink-0">{business.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:${business.secondaryPhoneE164}`}
                  className="flex items-center justify-between gap-3 w-full min-h-[46px] px-4 py-2.5 bg-[#FAF8F2] border border-[#101C32]/20 hover:border-[#D6B46A] text-[#101C32] rounded transition-colors text-xs sm:text-sm font-medium"
                >
                  <span className="whitespace-nowrap">Call Our Secondary Line</span>
                  <span className="text-[#173B68] tabular-nums shrink-0">
                    {business.secondaryPhoneDisplay}
                  </span>
                </a>
                <a
                  href={`tel:${business.primaryPhoneE164}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B68] hover:underline pt-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Speak to Customer Care</span>
                </a>
              </div>
            </div>

            {/* WhatsApp Customer Care */}
            <div className="bg-white border border-[#101C32]/12 rounded-lg p-7 space-y-4 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#173B68]">
                <MessageCircle className="w-5 h-5 text-[#D6B46A]" />
                <h2 className="font-display text-xl font-semibold text-[#101C32]">
                  WhatsApp Customer Care
                </h2>
              </div>
              <p className="text-sm text-[#667085] leading-relaxed">
                Start an instant WhatsApp conversation for property inquiries, viewings, or general
                assistance on Android, iPhone, or desktop.
              </p>
              <div className="space-y-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl(business.primaryPhoneE164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 w-full min-h-[46px] px-4 py-2.5 bg-[#D6B46A] hover:bg-[#E8D6A8] text-[#101C32] rounded transition-colors text-xs sm:text-sm font-semibold"
                >
                  <span className="whitespace-nowrap">WhatsApp Primary Contact</span>
                  <span className="tabular-nums shrink-0">{business.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(business.secondaryPhoneE164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 w-full min-h-[46px] px-4 py-2.5 bg-[#FAF8F2] border border-[#101C32]/20 hover:border-[#D6B46A] text-[#101C32] rounded transition-colors text-xs sm:text-sm font-semibold"
                >
                  <span className="whitespace-nowrap">WhatsApp Secondary Contact</span>
                  <span className="text-[#173B68] tabular-nums shrink-0">
                    {business.secondaryPhoneDisplay}
                  </span>
                </a>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-[#173B68]">
                  <a
                    href={buildWhatsAppUrl(business.primaryPhoneE164)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Chat With Our Team
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={buildWhatsAppUrl(business.secondaryPhoneE164, {
                      propertyTitle: form.propertyOfInterest || undefined,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Property Inquiry via WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Official Business Details */}
            <div className="bg-white border border-[#101C32]/12 rounded-lg p-7 space-y-4 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#173B68]">
                <MapPin className="w-5 h-5 text-[#D6B46A]" />
                <h2 className="font-display text-xl font-semibold text-[#101C32]">
                  Business Information
                </h2>
              </div>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#667085]">Official Name</dt>
                  <dd className="text-[#101C32] font-medium mt-0.5">{business.businessName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#667085]">Location</dt>
                  <dd className="text-[#202938] mt-0.5">{business.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#667085] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#D6B46A]" />
                    <span>Business Email</span>
                  </dt>
                  <dd className="text-[#202938] mt-0.5 break-all">{business.businessEmail}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#667085] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D6B46A]" />
                    <span>Operating Hours</span>
                  </dt>
                  <dd className="text-[#202938] mt-0.5">{business.operatingHours}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Contact Form & Find Us Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Functional Validated Contact Form */}
            <div className="lg:col-span-7 bg-white border border-[#101C32]/12 rounded-lg p-7 sm:p-9 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
                Property &amp; General Inquiries
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32] mt-1">
                Send Us a Message
              </h2>
              <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                Complete the form below and our team will review your inquiry. For immediate
                real-time response, you may also message us on WhatsApp or call directly.
              </p>

              {submitSuccess && (
                <div
                  role="status"
                  className="mt-6 p-4 rounded-lg bg-[#FAF8F2] border border-[#173B68]/30 text-[#101C32] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#173B68] mt-0.5 shrink-0" />
                  <div className="text-sm space-y-1.5">
                    <p className="font-semibold">
                      Inquiry Recorded (Reference: {submitSuccess.id})
                    </p>
                    <p className="text-[#202938]/85">
                      {submitSuccess.deliveryMode === 'webhook_forwarded'
                        ? 'Your inquiry has been saved and forwarded to our inquiry relay.'
                        : 'Your inquiry has been saved to the Simani Real Estate Services inquiry log. Because automated email dispatch has not yet been connected, please also tap WhatsApp or call 0713334973 for urgent assistance.'}
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 mt-0.5 shrink-0" />
                  <p className="text-sm">{submitError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-semibold text-[#202938] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
                    />
                    {fieldErrors.fullName && (
                      <p className="text-xs text-red-700 mt-1">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#202938] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="e.g. 0713 334 973"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] tabular-nums focus:outline-none focus:border-[#173B68]"
                    />
                    {fieldErrors.phone && (
                      <p className="text-xs text-red-700 mt-1">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#202938] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-red-700 mt-1">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold text-[#202938] mb-1.5"
                    >
                      Inquiry Type *
                    </label>
                    <select
                      id="contact-type"
                      value={form.inquiryType}
                      onChange={(e) =>
                        handleFieldChange('inquiryType', e.target.value as InquiryType)
                      }
                      className="w-full h-11 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
                    >
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-property"
                      className="block text-xs font-semibold text-[#202938] mb-1.5"
                    >
                      Property of Interest (Optional)
                    </label>
                    <input
                      id="contact-property"
                      type="text"
                      value={form.propertyOfInterest}
                      onChange={(e) => handleFieldChange('propertyOfInterest', e.target.value)}
                      placeholder="Property title or location"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#202938] mb-1.5"
                    >
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      placeholder="How can we assist you?"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
                    />
                    {fieldErrors.subject && (
                      <p className="text-xs text-red-700 mt-1">{fieldErrors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#202938] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Share details about the property type, preferred area, budget, or viewing dates..."
                    className="w-full p-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-red-700 mt-1">{fieldErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] disabled:opacity-60 rounded transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending...' : 'SEND MESSAGE'}</span>
                </button>
              </form>
            </div>

            {/* Find Us / Business Location */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#101C32]/12 rounded-lg p-7 sm:p-8 shadow-sm space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B68]">
                    Find Us
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#101C32] mt-1">
                    Business Location
                  </h2>
                </div>

                <div className="space-y-1.5 text-sm">
                  <p className="font-semibold text-[#101C32]">{business.businessName}</p>
                  <p className="text-[#202938]">{business.location}</p>
                  <p className="text-xs text-[#667085] pt-1">
                    Physical Address: <span className="font-medium">{business.physicalAddress}</span>
                  </p>
                </div>

                <div className="rounded-lg bg-[#101C32] text-[#FAF8F2] p-6 border border-[#D6B46A]/35 space-y-3">
                  <div className="flex items-center gap-2 text-[#D6B46A]">
                    <MapPin className="w-5 h-5" />
                    <span className="font-display text-lg font-semibold">
                      Kitutu Chache North, Kenya
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#FAF8F2]/80 leading-relaxed">
                    Exact street coordinates and embedded Google Maps pin will appear here once
                    the verified physical street address or landmark is provided and Google Maps is
                    enabled.
                  </p>
                  <a
                    href={googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#101C32] bg-[#D6B46A] hover:bg-[#E8D6A8] rounded transition-colors"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
