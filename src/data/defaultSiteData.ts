import type {
  BusinessProfile,
  FaqItem,
  GalleryItem,
  GalleryVideoItem,
  ServiceItem,
  SiteDataPayload,
} from '../types/realEstate';

export const HERO_IMAGE_URL = '/assets/aistudio/IMG-20261202-WA0012_1a5de60f.jpg';
export const ABOUT_SHOWCASE_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0013_8a93e254.jpg';
export const RESIDENTIAL_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0009_286faa5b.jpg';
export const APARTMENT_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0005_221132e5.jpg';
export const COMMERCIAL_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0006_2c817fb9.jpg';
export const LAND_HIGHLANDS_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0004_c666fd0f.jpg';
export const MANAGEMENT_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0014_466984b9.jpg';
export const CONSULTATION_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0018_b0f33f86.jpg';
export const INVESTMENT_IMAGE_URL =
  '/assets/aistudio/IMG-20261202-WA0010_902bec75.jpg';

export const DEFAULT_BUSINESS_PROFILE: BusinessProfile = {
  businessName: 'SIMANI REAL ESTATE SERVICES',
  location: 'Kitutu Chache North, Kenya',
  country: 'Kenya',
  dialingCode: '+254',
  primaryPhoneDisplay: '0713334973',
  secondaryPhoneDisplay: '0715195852',
  primaryPhoneE164: '+254713334973',
  secondaryPhoneE164: '+254715195852',
  businessEmail: '[INSERT VERIFIED BUSINESS EMAIL]',
  physicalAddress: '[INSERT VERIFIED STREET ADDRESS OR LANDMARK]',
  operatingHours: '[INSERT VERIFIED OPERATING HOURS]',
  businessDescription:
    'Real estate services connecting clients with property opportunities and dedicated customer assistance in Kitutu Chache North and across Kenya. Specific service categories are maintained as editable until confirmed by the business owner.',
  companyStory:
    '[INSERT VERIFIED COMPANY HISTORY, FOUNDING BACKGROUND, AND TEAM OVERVIEW — Do not publish unverified years of experience, awards, or credentials until confirmed by Simani Real Estate Services.]',
  socialLinks: {},
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'srv-residential-sales',
    number: '01',
    name: 'Residential Property Sales',
    summary:
      'Guidance for clients exploring residential homes and family properties, from initial inquiry to viewing coordination.',
    details:
      'Editable Service Category: Simani Real Estate Services can tailor this service description to reflect confirmed residential sales assistance, buyer support, and viewing coordination in Kitutu Chache North and surrounding areas.',
    imageUrl: RESIDENTIAL_IMAGE_URL,
    visualVariant: 'photo',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
  {
    id: 'srv-residential-rentals',
    number: '02',
    name: 'Residential Property Rentals',
    summary:
      'Support for tenants and landlords seeking well-matched residential rental units and clear tenancy communication.',
    details:
      'Editable Service Category: Designed to connect prospective tenants with verified rental opportunities while supporting property owners with transparent inquiry handling.',
    imageUrl: APARTMENT_IMAGE_URL,
    visualVariant: 'photo',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
  {
    id: 'srv-commercial-property',
    number: '03',
    name: 'Commercial Property',
    summary:
      'Assistance locating retail, office, and mixed-use commercial spaces aligned with business needs.',
    details:
      'Editable Service Category: Covers commercial space inquiries, business premises matching, and direct consultation with our team.',
    imageUrl: COMMERCIAL_IMAGE_URL,
    visualVariant: 'photo',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
  {
    id: 'srv-land-plots',
    number: '04',
    name: 'Land and Plot Opportunities',
    summary:
      'Structured support for individuals and families researching residential, agricultural, or development land parcels.',
    details:
      'Editable Service Category: Facilitates site inquiries, location orientation around Kitutu Chache North and Kenya, and transparent communication throughout your evaluation.',
    imageUrl: LAND_HIGHLANDS_IMAGE_URL,
    visualVariant: 'photo',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
  {
    id: 'srv-property-search',
    number: '05',
    name: 'Property Search Assistance',
    summary:
      'Dedicated search support when you know your preferred location, budget, or property type and want tailored options.',
    details:
      'Editable Service Category: Share your desired location, purpose (buy, rent, or lease), and budget so our team can assist with relevant opportunities.',
    imageUrl: HERO_IMAGE_URL,
    visualVariant: 'photo',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
  {
    id: 'srv-investment-assistance',
    number: '06',
    name: 'Property Investment Assistance',
    summary:
      'Thoughtful, client-focused discussions for individuals exploring long-term real estate opportunities in Kenya.',
    details:
      'Editable Service Category: Supports clients evaluating residential, commercial, or land opportunities with honest, transparent communication.',
    imageUrl: INVESTMENT_IMAGE_URL,
    visualVariant: 'photo',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
  {
    id: 'srv-property-management',
    number: '07',
    name: 'Property Management',
    summary:
      'Coordinated oversight and communication support for property owners seeking reliable care for their assets.',
    details:
      'Editable Service Category: Adaptable to the exact property management scope confirmed by Simani Real Estate Services.',
    imageUrl: MANAGEMENT_IMAGE_URL,
    visualVariant: 'management',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
  {
    id: 'srv-consultation',
    number: '08',
    name: 'Real Estate Consultation',
    summary:
      'One-on-one customer care and property guidance via phone, WhatsApp, or scheduled consultation.',
    details:
      'Editable Service Category: Direct access to our team on 0713334973 or 0715195852 to discuss your property questions.',
    imageUrl: CONSULTATION_IMAGE_URL,
    visualVariant: 'advisory',
    enabled: true,
    editableNote: 'Suggested category — confirm or refine in Owner Portal.',
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is Simani Real Estate Services?',
    answer:
      'Simani Real Estate Services is a real estate services provider based in Kitutu Chache North, Kenya, focused on connecting clients with property opportunities and providing attentive, transparent real estate assistance.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-2',
    question: 'Where is Simani Real Estate Services located?',
    answer:
      'We are located in Kitutu Chache North, Kenya. Exact street address / landmark details: [INSERT VERIFIED STREET ADDRESS OR LANDMARK — editable via the Owner Portal once confirmed].',
    isPlaceholderAnswer: true,
  },
  {
    id: 'faq-3',
    question: 'What real estate services do you offer?',
    answer:
      'Our website presents editable service categories including Residential Property Sales, Residential Property Rentals, Commercial Property, Land and Plot Opportunities, Property Search Assistance, Property Investment Assistance, Property Management, and Real Estate Consultation. Please contact us directly to confirm active offerings for your specific request.',
    isPlaceholderAnswer: true,
  },
  {
    id: 'faq-4',
    question: 'How can I find available properties?',
    answer:
      'Visit our Properties page to browse verified listings as they are published by our team, or use our Property Search interface to send your preferred location, budget, and property type directly to us for personalized assistance.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-5',
    question: 'How can I inquire about a property?',
    answer:
      'You can inquire through any property’s dedicated "Enquire About This Property" WhatsApp button, by calling 0713334973 or 0715195852, or by submitting our Contact Us inquiry form.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-6',
    question: 'Do you assist with buying properties?',
    answer:
      'Yes, prospective buyers can reach out to our team for guidance on available residential, commercial, or land opportunities matching their requirements. Confirm specific active listings directly via 0713334973 or 0715195852.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-7',
    question: 'Do you assist with property rentals?',
    answer:
      'We accept rental and leasing inquiries through our website, WhatsApp, and telephone lines. Reach out with your preferred area, budget, and bedroom count so our team can advise on current availability.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-8',
    question: 'Do you offer land and plot opportunities?',
    answer:
      'Land and plot inquiries are welcomed in Kitutu Chache North and across Kenya. Contact our team directly to discuss available parcels and arrange verified site evaluations.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-9',
    question: 'How can I contact your customer care team?',
    answer:
      'You can reach our Customer Care team directly by calling our primary line at 0713334973 or our secondary line at 0715195852, or by submitting an inquiry through our Contact Us page.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-10',
    question: 'Can I contact you through WhatsApp?',
    answer:
      'Yes. Both of our official numbers support WhatsApp: Primary WhatsApp (+254713334973) and Secondary WhatsApp (+254715195852). You can use the WhatsApp buttons across the site or the floating WhatsApp widget.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-11',
    question: 'What are your business operating hours?',
    answer:
      '[INSERT VERIFIED OPERATING HOURS — Please update official weekday and weekend business hours in the Owner Portal or contact 0713334973 / 0715195852 to confirm appointment availability.]',
    isPlaceholderAnswer: true,
  },
  {
    id: 'faq-12',
    question: 'How can I arrange a property viewing?',
    answer:
      'Contact our team via WhatsApp (+254713334973 or +254715195852), call us directly, or submit the Contact Form specifying the Property of Interest and your preferred viewing dates.',
    isPlaceholderAnswer: false,
  },
  {
    id: 'faq-13',
    question: 'How can I get directions to your business?',
    answer:
      'Our Find Us section on the Contact Us page provides a Get Directions link for Kitutu Chache North, Kenya. Once the exact physical landmark or street address is published by the business owner, precise pin directions will also appear there.',
    isPlaceholderAnswer: true,
  },
  {
    id: 'faq-14',
    question: 'How can I learn more about your services?',
    answer:
      'Explore our Services page for an overview of real estate categories, read our About Us page, or speak directly with our team at 0713334973 or 0715195852.',
    isPlaceholderAnswer: false,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Stone-Accented Contemporary Residence',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0012_1a5de60f.jpg',
    caption:
      'Completed single-story residence with stone facade, dark shingled roof, and paved cabro forecourt. Contact Simani Real Estate Services to inquire about availability.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-2',
    title: 'Two-Story Colonnade Villa Exterior',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0009_286faa5b.jpg',
    caption:
      'Executive two-story residential villa featuring tall fluted entrance columns, natural stone cladding, upper balcony, and floor-to-ceiling glazing.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-3',
    title: 'Multi-Story Gated Residence & Terrace',
    category: 'Commercial',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0006_2c817fb9.jpg',
    caption:
      'Multi-level perimeter-fenced property with stone accent piers, rooftop pergola terrace, solar lighting, and elevated water storage.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-4',
    title: 'Countryside Stone Bungalow',
    category: 'Land & Plots',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0004_c666fd0f.jpg',
    caption:
      'Spacious stone-clad rural bungalow with pitched maroon roof and expansive compound surrounded by mature greenery.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-5',
    title: 'Two-Story Estate Development',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0010_902bec75.jpg',
    caption:
      'Multi-level cream residence with portico columns, arched upper windows, and active forecourt landscaping works.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-6',
    title: 'Arched Portico & Column Entrance',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0015_3ad34e19.jpg',
    caption:
      'Architectural entrance arch with fluted pillar detail, warm stucco tones, and solid timber double doors.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-7',
    title: 'Marble Step & Mirror Wall Dining Foyer',
    category: 'Consultations',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0013_8a93e254.jpg',
    caption:
      'Elegant interior reception and dining hall featuring beveled mirror feature wall, warm gold chandelier, wainscot moldings, and marble flooring.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-8',
    title: 'Backlit Wood-Slat Media Lounge',
    category: 'Consultations',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0018_b0f33f86.jpg',
    caption:
      'Contemporary lounge interior highlighted by vertical timber slat paneling, dark veined marble TV backdrop, and warm ambient under-lighting.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-9',
    title: 'Sunlit Marble-Tiled Living Room',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0014_466984b9.jpg',
    caption:
      'Bright open living room finished with high-gloss veined marble floor tiles, recessed tray ceiling, and steel-and-timber security entrance door.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-10',
    title: 'Recessed Ceiling Living Space',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0019_0222d90d.jpg',
    caption:
      'Clean contemporary interior room with bright daylight windows, recessed gypsum ceiling detailing, and marble floor finish.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-11',
    title: 'Open-Plan Tiled Living & Kitchen Counter',
    category: 'Apartments',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0005_221132e5.jpg',
    caption:
      'Expansive open-plan tiled living and dining hall connecting smoothly to a fitted wood-trimmed kitchen service counter.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-12',
    title: 'Timber-Slatted Breakfast Bar & Kitchen',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0008_99d77318.jpg',
    caption:
      'Modern kitchen framing with ribbed hardwood surround, stone breakfast counter, twin pendant lights, and black cabinetry.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-13',
    title: 'Fitted Island Gas Hob & Granite Station',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0011_1a5f708e.jpg',
    caption:
      'Dedicated cooking station featuring a five-burner stainless gas hob, black granite countertop, subway tile splashback, and overhead wood cabinetry.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-14',
    title: 'Built-In Kitchen Appliances & Granite Island',
    category: 'Residential',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0017_0ba7e7f4.jpg',
    caption:
      'Full modern kitchen suite combining built-in wall oven and microwave, woodgrain cabinetry, and generous granite prep surfaces.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-15',
    title: 'Sculpted Gypsum Ceiling & Chandelier',
    category: 'Consultations',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0023_9ef5ae50.jpg',
    caption:
      'Custom circular gypsum ceiling feature paired with wrought-iron chandelier lighting and framed interior artwork.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-16',
    title: 'Furnished Executive Guest Suite',
    category: 'Apartments',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0021_1908e728.jpg',
    caption:
      'Bright furnished bedroom suite with upholstered espresso headboard, warm pendant bedside lighting, sheer drapes, and tiled flooring.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-17',
    title: 'Teal Accent Furnished Bedroom Suite',
    category: 'Apartments',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0020_a30ab0b0.jpg',
    caption:
      'Warm furnished suite with timber headboard, handcrafted woven wall baskets, fitted wardrobe, and brass sconce lighting.',
    sourceType: 'uploaded_showcase',
  },
  {
    id: 'gal-18',
    title: 'Timber-Framed Classic Guest Suite',
    category: 'Apartments',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0022_07b1a7d2.jpg',
    caption:
      'Furnished bedroom suite featuring solid hardwood bedframe, matching wardrobe, sheer curtains, and rich crimson-and-navy drapery.',
    sourceType: 'uploaded_showcase',
  },
];

export const DEFAULT_GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: 'vid-1',
    title: 'Lounge & Reception Space Walkthrough',
    category: 'Interior Tour',
    videoUrl: '/assets/aistudio/VID-20261202-WA0025_c4401c84.mp4',
    caption:
      'Video tour showcasing lounge seating layout, gypsum ceiling lighting, and reception finishing details.',
  },
  {
    id: 'vid-2',
    title: 'Furnished Guest Suite & Bathroom Walkthrough',
    category: 'Suite Tour',
    videoUrl: '/assets/aistudio/VID-20261202-WA0026_8484839f.mp4',
    caption:
      'Inside tour of a furnished suite bedroom and tiled modern en-suite bathroom facilities.',
  },
  {
    id: 'vid-3',
    title: 'Conference & Event Hall Walkthrough',
    category: 'Commercial Space',
    videoUrl: '/assets/aistudio/VID-20261202-WA0024_d9543d63.mp4',
    caption:
      'Brief walkthrough of an indoor conference and multi-purpose event hall setup.',
  },
];

export const DEFAULT_SITE_DATA: SiteDataPayload = {
  business: DEFAULT_BUSINESS_PROFILE,
  properties: [], // Strictly zero fabricated listings; populated only when verified by owner
  services: DEFAULT_SERVICES,
  faqs: DEFAULT_FAQS,
  testimonials: [], // Strictly zero fabricated reviews; populated only when genuine reviews exist
  gallery: DEFAULT_GALLERY,
  galleryVideos: DEFAULT_GALLERY_VIDEOS,
};
