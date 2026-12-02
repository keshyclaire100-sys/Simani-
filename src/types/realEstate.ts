export type PropertyPurpose = 'Buy' | 'Rent' | 'Lease';

export type PropertyCategory =
  | 'Residential Home'
  | 'Apartment'
  | 'Commercial Property'
  | 'Land & Plot'
  | 'Development';

export type PropertyAvailability =
  | 'Available'
  | 'Under Offer'
  | 'Sold'
  | 'Leased'
  | 'Pending Verification';

export interface PropertyListing {
  id: string;
  title: string;
  location: string;
  category: PropertyCategory;
  purpose: PropertyPurpose;
  priceKes: number | null;
  priceNote?: string;
  bedrooms: number | null;
  bathrooms: number | null;
  landSize: string;
  description: string;
  features: string[];
  images: string[];
  availability: PropertyAvailability;
  featured: boolean;
  verifiedByOwner: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyFilterCriteria {
  location: string;
  category: string;
  purpose: 'All' | PropertyPurpose;
  minBudget: string;
  maxBudget: string;
  bedrooms: string;
  searchQuery: string;
}

export type PropertySortOption = 'newest' | 'price_asc' | 'price_desc';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  summary: string;
  details: string;
  imageUrl?: string;
  visualVariant: 'photo' | 'advisory' | 'management';
  enabled: boolean;
  editableNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholderAnswer: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrLocation: string;
  reviewText: string;
  rating: number | null;
  date: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Residential' | 'Apartments' | 'Commercial' | 'Land & Plots' | 'Consultations';
  imageUrl: string;
  caption: string;
  sourceType: 'illustrative' | 'uploaded_showcase' | 'company_listing';
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
  caption: string;
}

export interface BusinessProfile {
  businessName: string;
  location: string;
  country: string;
  dialingCode: string;
  primaryPhoneDisplay: string;
  secondaryPhoneDisplay: string;
  primaryPhoneE164: string;
  secondaryPhoneE164: string;
  businessEmail: string;
  physicalAddress: string;
  operatingHours: string;
  businessDescription: string;
  companyStory: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export type InquiryType =
  | 'Buying a Property'
  | 'Renting a Property'
  | 'Selling a Property'
  | 'Land Inquiry'
  | 'Property Management'
  | 'General Inquiry'
  | 'Other';

export interface ContactInquiryInput {
  fullName: string;
  phone: string;
  email: string;
  inquiryType: InquiryType;
  propertyOfInterest: string;
  subject: string;
  message: string;
}

export interface ContactInquiryRecord extends ContactInquiryInput {
  id: string;
  createdAt: string;
  deliveryMode: 'portal_recorded' | 'webhook_forwarded';
}

export interface SiteDataPayload {
  business: BusinessProfile;
  properties: PropertyListing[];
  services: ServiceItem[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
  galleryVideos?: GalleryVideoItem[];
}
