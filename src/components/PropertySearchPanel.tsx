import React from 'react';
import { RotateCcw, Search } from 'lucide-react';
import type { PropertyFilterCriteria, PropertyPurpose } from '../types/realEstate';

interface PropertySearchPanelProps {
  filters: PropertyFilterCriteria;
  onChange: (next: PropertyFilterCriteria) => void;
  onSearchSubmit: () => void;
  onReset?: () => void;
  compact?: boolean;
}

const PROPERTY_TYPES = [
  'All',
  'Residential Home',
  'Apartment',
  'Commercial Property',
  'Land & Plot',
  'Development',
];

const PURPOSES: Array<'All' | PropertyPurpose> = ['All', 'Buy', 'Rent', 'Lease'];
const BEDROOM_OPTIONS = ['Any', '1', '2', '3', '4', '5'];

export function PropertySearchPanel({
  filters,
  onChange,
  onSearchSubmit,
  onReset,
  compact = false,
}: PropertySearchPanelProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const updateField = <K extends keyof PropertyFilterCriteria>(
    key: K,
    value: PropertyFilterCriteria[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-[#101C32]/12 rounded-lg shadow-sm ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="lg:col-span-2">
          <label
            htmlFor="search-location"
            className="block text-xs font-semibold text-[#202938] mb-1.5"
          >
            Location
          </label>
          <input
            id="search-location"
            type="text"
            value={filters.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="e.g. Kitutu Chache North, Kisii"
            className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] placeholder:text-[#667085] focus:outline-none focus:border-[#173B68]"
          />
        </div>

        <div>
          <label
            htmlFor="search-type"
            className="block text-xs font-semibold text-[#202938] mb-1.5"
          >
            Property Type
          </label>
          <select
            id="search-type"
            value={filters.category}
            onChange={(e) => updateField('category', e.target.value)}
            className="w-full h-11 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
          >
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === 'All' ? 'All Property Types' : type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="search-purpose"
            className="block text-xs font-semibold text-[#202938] mb-1.5"
          >
            Purpose
          </label>
          <select
            id="search-purpose"
            value={filters.purpose}
            onChange={(e) => updateField('purpose', e.target.value as 'All' | PropertyPurpose)}
            className="w-full h-11 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
          >
            {PURPOSES.map((p) => (
              <option key={p} value={p}>
                {p === 'All' ? 'Buy, Rent or Lease' : p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="search-min-budget"
            className="block text-xs font-semibold text-[#202938] mb-1.5"
          >
            Min Budget (KES)
          </label>
          <input
            id="search-min-budget"
            type="number"
            min="0"
            value={filters.minBudget}
            onChange={(e) => updateField('minBudget', e.target.value)}
            placeholder="Minimum"
            className="w-full h-11 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] placeholder:text-[#667085] tabular-nums focus:outline-none focus:border-[#173B68]"
          />
        </div>

        <div>
          <label
            htmlFor="search-max-budget"
            className="block text-xs font-semibold text-[#202938] mb-1.5"
          >
            Max Budget (KES)
          </label>
          <input
            id="search-max-budget"
            type="number"
            min="0"
            value={filters.maxBudget}
            onChange={(e) => updateField('maxBudget', e.target.value)}
            placeholder="Maximum"
            className="w-full h-11 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] placeholder:text-[#667085] tabular-nums focus:outline-none focus:border-[#173B68]"
          />
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#101C32]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
          <div>
            <label
              htmlFor="search-bedrooms"
              className="block text-xs font-semibold text-[#202938] mb-1.5"
            >
              Bedrooms
            </label>
            <select
              id="search-bedrooms"
              value={filters.bedrooms}
              onChange={(e) => updateField('bedrooms', e.target.value)}
              className="w-full h-11 px-3 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] focus:outline-none focus:border-[#173B68]"
            >
              {BEDROOM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'Any' ? 'Any Bedrooms' : `${opt}+ Bedrooms`}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="search-keyword"
              className="block text-xs font-semibold text-[#202938] mb-1.5"
            >
              Keyword or Feature
            </label>
            <input
              id="search-keyword"
              type="text"
              value={filters.searchQuery}
              onChange={(e) => updateField('searchQuery', e.target.value)}
              placeholder="e.g. Title deed, borehole, corner plot"
              className="w-full h-11 px-3.5 text-sm bg-[#FAF8F2] border border-[#101C32]/15 rounded text-[#202938] placeholder:text-[#667085] focus:outline-none focus:border-[#173B68]"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-4 text-xs font-semibold uppercase tracking-wider text-[#202938] bg-[#F1F3F6] hover:bg-[#E8D6A8]/40 rounded transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 text-xs font-semibold uppercase tracking-wider text-[#FAF8F2] bg-[#173B68] hover:bg-[#101C32] rounded transition-colors whitespace-nowrap"
          >
            <Search className="w-4 h-4 text-[#D6B46A]" />
            <span>Search Properties</span>
          </button>
        </div>
      </div>
    </form>
  );
}
