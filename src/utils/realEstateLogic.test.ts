import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  filterAndSortProperties,
  formatCurrencyKES,
  isSafeImageUrl,
  sanitizePropertyPayload,
  summarizeSearchCriteria,
  validateContactForm,
} from './realEstateLogic';
import type { PropertyFilterCriteria, PropertyListing } from '../types/realEstate';

const SAMPLE_PROPERTIES: PropertyListing[] = [
  {
    id: 'prop-1',
    title: 'Three-Bedroom Family Residence',
    location: 'Kitutu Chache North, Kisii',
    category: 'Residential Home',
    purpose: 'Buy',
    priceKes: 9500000,
    bedrooms: 3,
    bathrooms: 2,
    landSize: '0.25 Acres',
    description: 'Spacious verified residential home with secure perimeter.',
    features: ['Perimeter Wall', 'Borehole Water'],
    images: [],
    availability: 'Available',
    featured: true,
    verifiedByOwner: true,
    createdAt: '2026-11-10T08:00:00.000Z',
    updatedAt: '2026-11-10T08:00:00.000Z',
  },
  {
    id: 'prop-2',
    title: 'Half-Acre Commercial Corner Plot',
    location: 'Marani, Kitutu Chache North',
    category: 'Land & Plot',
    purpose: 'Buy',
    priceKes: 4200000,
    bedrooms: null,
    bathrooms: null,
    landSize: '0.5 Acres',
    description: 'Road-fronting parcel suitable for commercial development.',
    features: ['Tarmac Frontage'],
    images: [],
    availability: 'Available',
    featured: false,
    verifiedByOwner: true,
    createdAt: '2026-11-20T08:00:00.000Z',
    updatedAt: '2026-11-20T08:00:00.000Z',
  },
  {
    id: 'prop-3',
    title: 'Two-Bedroom Executive Apartment',
    location: 'Kisii Town Border',
    category: 'Apartment',
    purpose: 'Rent',
    priceKes: 32000,
    priceNote: 'per month',
    bedrooms: 2,
    bathrooms: 2,
    landSize: '',
    description: 'Quiet residential apartment unit with ample parking.',
    features: ['Parking', 'Backup Water'],
    images: [],
    availability: 'Available',
    featured: true,
    verifiedByOwner: true,
    createdAt: '2026-11-25T08:00:00.000Z',
    updatedAt: '2026-11-25T08:00:00.000Z',
  },
];

const DEFAULT_FILTERS: PropertyFilterCriteria = {
  location: '',
  category: 'All',
  purpose: 'All',
  minBudget: '',
  maxBudget: '',
  bedrooms: 'Any',
  searchQuery: '',
};

test('buildWhatsAppUrl constructs verified primary and secondary URLs with pre-filled messages', () => {
  const defaultUrl = buildWhatsAppUrl('254713334973');
  assert.ok(defaultUrl.startsWith('https://wa.me/254713334973?text='));
  assert.ok(
    decodeURIComponent(defaultUrl).includes(
      'Hello Simani Real Estate Services, I visited your website and would like to make a property inquiry. Kindly assist me.',
    ),
  );

  const propertyUrl = buildWhatsAppUrl('+254715195852', {
    propertyTitle: 'Three-Bedroom Family Residence',
  });
  assert.ok(propertyUrl.startsWith('https://wa.me/254715195852?text='));
  assert.ok(decodeURIComponent(propertyUrl).includes('Three-Bedroom Family Residence'));
});

test('filterAndSortProperties filters by purpose, category, budget, bedrooms and sorts properly', () => {
  const buyResults = filterAndSortProperties(SAMPLE_PROPERTIES, {
    ...DEFAULT_FILTERS,
    purpose: 'Buy',
  });
  assert.equal(buyResults.length, 2);
  assert.equal(buyResults[0].id, 'prop-2'); // newest first

  const budgetSorted = filterAndSortProperties(
    SAMPLE_PROPERTIES,
    {
      ...DEFAULT_FILTERS,
      minBudget: '4000000',
      maxBudget: '10000000',
    },
    'price_asc',
  );
  assert.deepEqual(
    budgetSorted.map((p) => p.id),
    ['prop-2', 'prop-1'],
  );

  const bedroomFiltered = filterAndSortProperties(SAMPLE_PROPERTIES, {
    ...DEFAULT_FILTERS,
    bedrooms: '3',
  });
  assert.deepEqual(
    bedroomFiltered.map((p) => p.id),
    ['prop-1'],
  );
});

test('formatCurrencyKES handles verified prices and missing prices honestly', () => {
  assert.ok(formatCurrencyKES(9500000).includes('9,500,000'));
  assert.equal(formatCurrencyKES(null), 'Price Pending Verification');
  assert.equal(formatCurrencyKES(32000, 'per month').includes('per month'), true);
});

test('validateContactForm rejects invalid fields and accepts valid submissions', () => {
  const invalid = validateContactForm({
    fullName: 'A',
    phone: '123',
    email: 'bad-email',
    inquiryType: 'Buying a Property',
    propertyOfInterest: '',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    fullName: 'Grace Moraa',
    phone: '0713334973',
    email: 'grace@example.com',
    inquiryType: 'Land Inquiry',
    propertyOfInterest: 'Marani Plot',
    subject: 'Plot viewing request',
    message: 'Hello, I would like to arrange a viewing in Kitutu Chache North.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('summarizeSearchCriteria creates readable inquiry summary', () => {
  const summary = summarizeSearchCriteria({
    ...DEFAULT_FILTERS,
    purpose: 'Buy',
    category: 'Land & Plot',
    location: 'Kitutu Chache North',
  });
  assert.ok(summary.includes('Purpose: Buy'));
  assert.ok(summary.includes('Type: Land & Plot'));
  assert.ok(summary.includes('Location: Kitutu Chache North'));
});

test('sanitizePropertyPayload and isSafeImageUrl enforce safe URLs and required fields', () => {
  assert.equal(isSafeImageUrl('javascript:alert(1)'), false);
  assert.equal(isSafeImageUrl('/assets/aistudio/IMG-20261202-WA0012_1a5de60f.jpg'), true);
  assert.equal(isSafeImageUrl('https://example.com/house.jpg'), true);

  const bad = sanitizePropertyPayload({ title: 'Hi', location: '', description: 'Short' });
  assert.equal(bad.valid, false);

  const good = sanitizePropertyPayload({
    title: 'Kitutu Family Home',
    location: 'Kitutu Chache North',
    category: 'Residential Home',
    purpose: 'Buy',
    priceKes: 7800000,
    bedrooms: 3,
    bathrooms: 2,
    landSize: '0.25 Acres',
    description: 'Verified family residence with title deed ready for review.',
    features: ['Title Deed', 'Fenced'],
    images: ['javascript:alert(1)', '/assets/aistudio/IMG-20261202-WA0012_1a5de60f.jpg'],
    availability: 'Available',
    featured: true,
  });
  assert.equal(good.valid, true);
  assert.equal(good.data?.images.length, 1);
});
