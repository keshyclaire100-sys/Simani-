import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Maximize2, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import { DEFAULT_GALLERY_VIDEOS } from '../data/defaultSiteData';
import type { GalleryItem, GalleryVideoItem } from '../types/realEstate';

const GALLERY_CATEGORIES = [
  'All',
  'Residential',
  'Apartments',
  'Commercial',
  'Land & Plots',
  'Consultations',
] as const;

function getSourceLabel(sourceType: GalleryItem['sourceType']): string {
  if (sourceType === 'company_listing') return 'Verified Company Listing';
  if (sourceType === 'uploaded_showcase') return 'Property Showcase';
  return 'Architectural Showcase';
}

export function GalleryPage() {
  const { siteData } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items: GalleryItem[] =
    selectedCategory === 'All'
      ? siteData.gallery
      : siteData.gallery.filter((item) => item.category === selectedCategory);

  const videos: GalleryVideoItem[] =
    siteData.galleryVideos && siteData.galleryVideos.length > 0
      ? siteData.galleryVideos
      : DEFAULT_GALLERY_VIDEOS;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <div className="pt-20 bg-[#FAF8F2] min-h-screen">
      <section className="bg-[#101C32] text-[#FAF8F2] py-16 sm:py-20 border-b border-[#D6B46A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
            Property &amp; Architectural Gallery
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-3">
            Property Photographs &amp; Video Walkthroughs
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F2]/80 mt-4 max-w-2xl leading-relaxed">
            Explore exterior residences, luxury interior finishes, fitted kitchens, furnished suites,
            and video tours. Contact Simani Real Estate Services on 0713334973 or 0715195852 to
            verify current availability and pricing.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by property category"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                    active
                      ? 'bg-[#101C32] text-[#D6B46A]'
                      : 'bg-white border border-[#101C32]/15 text-[#202938] hover:border-[#D6B46A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, idx) => (
                <article
                  key={item.id}
                  className="group bg-white border border-[#101C32]/12 rounded-lg overflow-hidden shadow-sm flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Enlarge ${item.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#101C32] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101C32]/80 text-[#FAF8F2] opacity-90 group-hover:bg-[#D6B46A] group-hover:text-[#101C32] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#667085]">
                        {item.category} · {getSourceLabel(item.sourceType)}
                      </p>
                      <h2 className="font-display text-xl font-semibold text-[#101C32] mt-1">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#202938]/80 mt-2 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#101C32]/12 rounded-lg p-10 text-center">
              <p className="text-sm text-[#667085]">
                No images found in this category yet. Select All to view the full gallery.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Video Walkthroughs Section */}
      {videos.length > 0 && (
        <section className="py-12 sm:py-16 bg-white border-t border-[#101C32]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#173B68]">
                <Film className="w-4 h-4 text-[#D6B46A]" />
                <span>Video Tours</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101C32] mt-2">
                Property &amp; Space Video Walkthroughs
              </h2>
              <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                Preview interior layouts, suites, and multi-purpose spaces captured in our uploaded
                walkthrough clips.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {videos.map((vid) => (
                <article
                  key={vid.id}
                  className="bg-[#FAF8F2] border border-[#101C32]/12 rounded-lg overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="aspect-video bg-[#101C32] relative">
                    <video
                      src={vid.videoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={vid.title}
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <p className="text-xs text-[#667085]">{vid.category} · Video Walkthrough</p>
                    <h3 className="font-display text-lg font-semibold text-[#101C32]">
                      {vid.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#202938]/80 leading-relaxed">
                      {vid.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#101C32]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#101C32] border border-[#D6B46A]/40 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 flex items-center justify-between border-b border-[#FAF8F2]/15">
              <div>
                <p className="text-xs text-[#D6B46A]">
                  {activeItem.category} · {getSourceLabel(activeItem.sourceType)}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#FAF8F2]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close enlarged image"
                className="p-2 text-[#FAF8F2]/80 hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black aspect-[16/10]">
              <ResilientImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full h-full object-contain"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + items.length) % items.length,
                      )
                    }
                    aria-label="Previous gallery image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#101C32]/85 text-[#FAF8F2] hover:bg-[#D6B46A] hover:text-[#101C32] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length))
                    }
                    aria-label="Next gallery image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#101C32]/85 text-[#FAF8F2] hover:bg-[#D6B46A] hover:text-[#101C32] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 text-xs sm:text-sm text-[#FAF8F2]/85">
              {activeItem.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
