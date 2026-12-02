import type {
  ContactInquiryInput,
  PropertyAvailability,
  PropertyCategory,
  PropertyFilterCriteria,
  PropertyListing,
  PropertyPurpose,
  PropertySortOption,
} from '../types/realEstate';

export const DEFAULT_WHATSAPP_GREETING =
  'Hello Simani Real Estate Services, I visited your website and would like to make a property inquiry. Kindly assist me.';

export function buildWhatsAppUrl(
  phoneNumberDigits: string,
  options?: {
    propertyTitle?: string;
    serviceName?: string;
    searchSummary?: string;
    customMessage?: string;
  },
): string {
  const cleanDigits = phoneNumberDigits.replace(/[^\d]/g, '');
  let message = DEFAULT_WHATSAPP_GREETING;

  if (options?.customMessage?.trim()) {
    message = options.customMessage.trim();
  } else if (options?.propertyTitle?.trim()) {
    message = `Hello Simani Real Estate Services, I visited your website and would like to make a property inquiry regarding "${options.propertyTitle.trim()}". Kindly assist me.`;
  } else if (options?.serviceName?.trim()) {
    message = `Hello Simani Real Estate Services, I visited your website and would like to inquire about your ${options.serviceName.trim()} service. Kindly assist me.`;
  } else if (options?.searchSummary?.trim()) {
    message = `Hello Simani Real Estate Services, I visited your website and would like assistance finding a property matching these criteria: ${options.searchSummary.trim()}. Kindly assist me.`;
  }

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function formatCurrencyKES(amount: number | null | undefined, priceNote?: string): string {
  if (typeof amount === 'number' && Number.isFinite(amount) && amount > 0) {
    const formatted = new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 0,
    }).format(amount);
    return priceNote ? `${formatted} (${priceNote})` : formatted;
  }
  return priceNote?.trim() || 'Price Pending Verification';
}

export function summarizeSearchCriteria(filters: PropertyFilterCriteria): string {
  const parts: string[] = [];
  if (filters.purpose && filters.purpose !== 'All') parts.push(`Purpose: ${filters.purpose}`);
  if (filters.category && filters.category !== 'All') parts.push(`Type: ${filters.category}`);
  if (filters.location.trim()) parts.push(`Location: ${filters.location.trim()}`);
  if (filters.bedrooms && filters.bedrooms !== 'Any') parts.push(`Bedrooms: ${filters.bedrooms}+`);
  if (filters.minBudget.trim() || filters.maxBudget.trim()) {
    const minLabel = filters.minBudget.trim() ? `KES ${Number(filters.minBudget).toLocaleString('en-KE')}` : 'Any';
    const maxLabel = filters.maxBudget.trim() ? `KES ${Number(filters.maxBudget).toLocaleString('en-KE')}` : 'Any';
    parts.push(`Budget: ${minLabel} to ${maxLabel}`);
  }
  if (filters.searchQuery.trim()) parts.push(`Notes: ${filters.searchQuery.trim()}`);
  return parts.length > 0 ? parts.join(' | ') : 'General property search in Kitutu Chache North / Kenya';
}

export function filterAndSortProperties(
  listings: PropertyListing[],
  filters: PropertyFilterCriteria,
  sortBy: PropertySortOption = 'newest',
): PropertyListing[] {
  const minBudgetNum = filters.minBudget.trim() ? Number(filters.minBudget) : null;
  const maxBudgetNum = filters.maxBudget.trim() ? Number(filters.maxBudget) : null;
  const minBedsNum =
    filters.bedrooms && filters.bedrooms !== 'Any' ? Number(filters.bedrooms) : null;
  const locNeedle = filters.location.trim().toLowerCase();
  const queryNeedle = filters.searchQuery.trim().toLowerCase();

  const filtered = listings.filter((item) => {
    if (filters.purpose !== 'All' && item.purpose !== filters.purpose) return false;
    if (filters.category !== 'All' && item.category !== filters.category) return false;
    if (locNeedle && !item.location.toLowerCase().includes(locNeedle)) return false;

    if (queryNeedle) {
      const haystack = `${item.title} ${item.location} ${item.description} ${item.category} ${item.features.join(' ')}`.toLowerCase();
      if (!haystack.includes(queryNeedle)) return false;
    }

    if (minBedsNum !== null && Number.isFinite(minBedsNum)) {
      if (item.bedrooms === null || item.bedrooms < minBedsNum) return false;
    }

    if (minBudgetNum !== null && Number.isFinite(minBudgetNum)) {
      if (item.priceKes === null || item.priceKes < minBudgetNum) return false;
    }

    if (maxBudgetNum !== null && Number.isFinite(maxBudgetNum)) {
      if (item.priceKes === null || item.priceKes > maxBudgetNum) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'price_asc') {
      const priceA = a.priceKes ?? Number.MAX_SAFE_INTEGER;
      const priceB = b.priceKes ?? Number.MAX_SAFE_INTEGER;
      return priceA - priceB;
    }
    if (sortBy === 'price_desc') {
      const priceA = a.priceKes ?? -1;
      const priceB = b.priceKes ?? -1;
      return priceB - priceA;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInquiryInput, string>>;
}

export function validateContactForm(input: ContactInquiryInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = (input.phone || '').replace(/[^\d]/g, '');
  if (digitsOnly.length < 9 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid Kenyan or international telephone number.';
  }

  if (input.email && input.email.trim().length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
  } else {
    errors.email = 'Please enter your email address.';
  }

  if (!input.subject || input.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject for your inquiry.';
  }

  if (!input.message || input.message.trim().length < 10) {
    errors.message = 'Please enter a message with at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

const VALID_PURPOSES: PropertyPurpose[] = ['Buy', 'Rent', 'Lease'];
const VALID_CATEGORIES: PropertyCategory[] = [
  'Residential Home',
  'Apartment',
  'Commercial Property',
  'Land & Plot',
  'Development',
];
const VALID_AVAILABILITY: PropertyAvailability[] = [
  'Available',
  'Under Offer',
  'Sold',
  'Leased',
  'Pending Verification',
];

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/assets/aistudio/') || trimmed.startsWith('/src/assets/')) return true;
  if (trimmed.startsWith('data:image/jpeg;base64,') || trimmed.startsWith('data:image/png;base64,') || trimmed.startsWith('data:image/webp;base64,')) {
    return trimmed.length <= 2_500_000;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function sanitizePropertyPayload(raw: Partial<PropertyListing>): {
  valid: boolean;
  error?: string;
  data?: Omit<PropertyListing, 'id' | 'createdAt' | 'updatedAt'>;
} {
  const title = (raw.title || '').trim();
  const location = (raw.location || '').trim();
  const description = (raw.description || '').trim();

  if (title.length < 3) {
    return { valid: false, error: 'Property title must be at least 3 characters.' };
  }
  if (location.length < 2) {
    return { valid: false, error: 'Property location is required.' };
  }
  if (description.length < 10) {
    return { valid: false, error: 'Property description must be at least 10 characters.' };
  }

  const purpose: PropertyPurpose = VALID_PURPOSES.includes(raw.purpose as PropertyPurpose)
    ? (raw.purpose as PropertyPurpose)
    : 'Buy';

  const category: PropertyCategory = VALID_CATEGORIES.includes(raw.category as PropertyCategory)
    ? (raw.category as PropertyCategory)
    : 'Residential Home';

  const availability: PropertyAvailability = VALID_AVAILABILITY.includes(
    raw.availability as PropertyAvailability,
  )
    ? (raw.availability as PropertyAvailability)
    : 'Available';

  const priceKes =
    raw.priceKes !== null && raw.priceKes !== undefined && Number(raw.priceKes) > 0
      ? Math.round(Number(raw.priceKes))
      : null;

  const bedrooms =
    raw.bedrooms !== null && raw.bedrooms !== undefined && Number(raw.bedrooms) >= 0
      ? Math.round(Number(raw.bedrooms))
      : null;

  const bathrooms =
    raw.bathrooms !== null && raw.bathrooms !== undefined && Number(raw.bathrooms) >= 0
      ? Math.round(Number(raw.bathrooms))
      : null;

  const features = Array.isArray(raw.features)
    ? raw.features.map((f) => String(f).trim()).filter(Boolean).slice(0, 20)
    : [];

  const images = Array.isArray(raw.images)
    ? raw.images.map((img) => String(img).trim()).filter(isSafeImageUrl).slice(0, 8)
    : [];

  return {
    valid: true,
    data: {
      title,
      location,
      category,
      purpose,
      priceKes,
      priceNote: (raw.priceNote || '').trim(),
      bedrooms,
      bathrooms,
      landSize: (raw.landSize || '').trim(),
      description,
      features,
      images,
      availability,
      featured: Boolean(raw.featured),
      verifiedByOwner: true,
    },
  };
}
