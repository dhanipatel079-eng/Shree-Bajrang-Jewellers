import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Phone,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Bridal Gold" | "Bangles" | "Earrings" | "Daily & Festive" | "Showroom";
  purity: string;
  caption: string;
  src: string;
  alt: string;
}

interface GalleryPageProps {
  photos: GalleryPhoto[];
  storePhoneDisplay: string;
  storePhoneHref: string;
  mapsUrl: string;
  onBackHome: () => void;
  onEnquirePiece: (photo: GalleryPhoto) => void;
}

const GALLERY_FILTERS = [
  "All Images",
  "Bridal Gold",
  "Bangles",
  "Earrings",
  "Daily & Festive",
  "Showroom",
] as const;

type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export function GalleryPage({
  photos,
  storePhoneDisplay,
  storePhoneHref,
  mapsUrl,
  onBackHome,
  onEnquirePiece,
}: GalleryPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>("All Images");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const visiblePhotos =
    filter === "All Images"
      ? photos
      : photos.filter((photo) => photo.category === filter);

  const openLightbox = (index: number) => {
    setZoomLevel(1);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomLevel(1);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        setZoomLevel(1);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (e.key === "ArrowLeft") {
        setZoomLevel(1);
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      } else if (e.key === "+" || e.key === "=") {
        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))));
      } else if (e.key === "-") {
        setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const activeLightboxPhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <div className="bg-[#090909] text-[#f6f0e4]">
      {/* Page Hero Header */}
      <section className="border-b border-[#2b2113] bg-[radial-gradient(ellipse_at_15%_25%,#2d1f0d_0%,transparent_50%),linear-gradient(125deg,#090909_0%,#14100a_60%,#080808_100%)] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#d8b56a] uppercase transition-colors hover:text-[#f4dfaa] cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Storefront</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-[#9c8e77]">
              <span>Shree Bajrang Jewellers</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#f4dfaa]">Image Gallery</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.26em] text-[#d8b56a] uppercase">
                Shree Bajrang Jewellers · Dharavi, Mumbai
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] font-normal text-[#f4dfaa] [text-wrap:balance]">
                Jewellery Lookbook &amp; Showroom Gallery
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#c8c0b2]">
                Explore high-resolution views of our bridal chokers, carved 22K gold bangles,
                jhumkas, mangalsutras, and the Shree Bajrang Jewellers showroom on Jogalekar Nalla
                Road.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <LiquidButton
                asChild
                size="lg"
                className="text-xs font-semibold tracking-[0.14em] text-[#fff6dc] uppercase shrink-0"
              >
                <a href={storePhoneHref}>
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {storePhoneDisplay}</span>
                </a>
              </LiquidButton>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#8c6a32] px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#f4dfaa] uppercase transition-colors hover:border-[#d8b56a] hover:bg-[#19140d] whitespace-nowrap shrink-0"
              >
                <MapPin className="h-3.5 w-3.5 text-[#d8b56a]" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Editorial Image Grid */}
      <section className="border-b border-[#2b2113] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#261d11] pb-6 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter gallery images"
              className="flex flex-wrap items-center gap-1.5 border border-[#3a2d19] bg-[#12100c] p-1.5"
            >
              {GALLERY_FILTERS.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(item);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-2 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#d8b56a] text-[#17120a]"
                        : "text-[#c8c0b2] hover:text-[#f4dfaa]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <p className="text-xs tracking-wider text-[#9c8e77] tabular-nums whitespace-nowrap">
              Showing {visiblePhotos.length} {visiblePhotos.length === 1 ? "photograph" : "photographs"}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, index) => (
              <article
                key={photo.id}
                className="group flex flex-col border border-[#352816] bg-[#12100c] transition-colors hover:border-[#75592b]"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`View and zoom image of ${photo.title}`}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#0c0a08] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b56a]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 border border-[#8c6a32]/80 bg-[#090909]/85 px-3 py-1.5 text-[11px] font-medium tracking-wider text-[#f4dfaa] uppercase">
                    <Expand className="h-3 w-3 text-[#d8b56a]" aria-hidden="true" />
                    <span>Zoom Image</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#b9b1a2]">
                      <span className="uppercase tracking-wider text-[#d8b56a]">
                        {photo.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{photo.purity}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-normal text-[#f4dfaa]">
                      {photo.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#b9b1a2]">
                      {photo.caption}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#2c2214] pt-4">
                    <MetalButton
                      type="button"
                      variant="gold"
                      fullWidth
                      onClick={() => onEnquirePiece(photo)}
                    >
                      <span>Enquire in Store</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </MetalButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Name & Heritage Strip */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 border border-[#3d2e19] bg-[#110f0b] p-8 md:grid-cols-3 lg:p-10">
            <div className="border-b border-[#2b2113] pb-6 md:border-r md:border-b-0 md:pr-6 md:pb-0">
              <p className="text-xs font-medium tracking-[0.22em] text-[#d8b56a] uppercase">
                01. Store Name &amp; Trust
              </p>
              <h3 className="mt-3 font-serif text-2xl text-[#f4dfaa]">
                Shree Bajrang Jewellers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b9b1a2]">
                Trusted by families across Dharavi and Mumbai for transparent gold purity,
                traditional craftsmanship, and personal attention.
              </p>
            </div>

            <div className="border-b border-[#2b2113] pb-6 md:border-r md:border-b-0 md:pr-6 md:pb-0">
              <p className="text-xs font-medium tracking-[0.22em] text-[#d8b56a] uppercase">
                02. In-Person Viewing
              </p>
              <h3 className="mt-3 font-serif text-2xl text-[#f4dfaa]">
                Bridal &amp; Festive Fittings
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b9b1a2]">
                Inspect layered necklaces, bangles, jhumkas, and custom wedding sets up close with
                weight and pricing clarity.
              </p>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-[#d8b56a] uppercase">
                  03. Visit Our Showroom
                </p>
                <h3 className="mt-3 font-serif text-2xl text-[#f4dfaa]">
                  Laxmi Baug, Dharavi
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b9b1a2]">
                  Opens at 10:00 AM on Jogalekar Nalla Road, Mumbai 400017.
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#d8b56a] uppercase underline underline-offset-4 hover:text-[#f4dfaa] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to Main Storefront</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Image Lightbox with Zoom & Close Controls */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col border border-[#594525] bg-[#100e0b] lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Toolbar: Zoom Controls + Close Button */}
            <div className="absolute top-3 right-3 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                disabled={zoomLevel <= 1}
                aria-label="Zoom out"
                className="inline-flex h-9 items-center gap-1.5 border border-[#594525] bg-[#090909]/92 px-3 text-xs font-medium text-[#f4dfaa] transition-colors hover:border-[#d8b56a] disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom Out</span>
              </button>

              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                disabled={zoomLevel >= 2.5}
                aria-label="Zoom in"
                className="inline-flex h-9 items-center gap-1.5 border border-[#594525] bg-[#090909]/92 px-3 text-xs font-medium text-[#f4dfaa] transition-colors hover:border-[#d8b56a] disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom In</span>
              </button>

              {zoomLevel > 1 && (
                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  aria-label="Reset zoom"
                  className="inline-flex h-9 items-center gap-1.5 border border-[#594525] bg-[#090909]/92 px-3 text-xs font-medium tabular-nums text-[#d8b56a] transition-colors hover:border-[#d8b56a] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{zoomLevel.toFixed(1)}x</span>
                </button>
              )}

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="inline-flex h-9 items-center gap-1.5 border border-[#d8b56a] bg-[#d8b56a] px-3.5 text-xs font-semibold tracking-wider text-[#17120a] uppercase transition-colors hover:bg-[#e5c782] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#070605] p-4 pt-14 lg:pt-4">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                referrerPolicy="no-referrer"
                onClick={() =>
                  setZoomLevel((z) => (z < 2 ? Number((z + 0.5).toFixed(1)) : 1))
                }
                style={{ transform: `scale(${zoomLevel})` }}
                className="max-h-[68vh] w-full origin-center object-contain transition-transform duration-200 cursor-zoom-in lg:h-[78vh] lg:max-h-[78vh]"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => {
                      setZoomLevel(1);
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                      );
                    }}
                    className="absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#594525] bg-[#090909]/85 text-[#f4dfaa] transition-colors hover:border-[#d8b56a] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => {
                      setZoomLevel(1);
                      setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length);
                    }}
                    className="absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#594525] bg-[#090909]/85 text-[#f4dfaa] transition-colors hover:border-[#d8b56a] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex w-full flex-col justify-between border-t border-[#2b2113] p-6 lg:w-80 lg:border-t-0 lg:border-l lg:p-8 lg:pt-16">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#d8b56a] uppercase tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(visiblePhotos.length).padStart(2, "0")} · {activeLightboxPhoto.category}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#f4dfaa]">
                  {activeLightboxPhoto.title}
                </h3>
                <p className="mt-2 text-xs tracking-wider text-[#9c8e77] uppercase">
                  {activeLightboxPhoto.purity}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#c8c0b2]">
                  {activeLightboxPhoto.caption}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <LiquidButton
                  asChild
                  size="lg"
                  className="w-full text-xs font-semibold tracking-[0.14em] text-[#fff6dc] uppercase"
                >
                  <a href={storePhoneHref}>
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call {storePhoneDisplay}</span>
                  </a>
                </LiquidButton>

                <MetalButton
                  type="button"
                  variant="gold"
                  fullWidth
                  onClick={() => {
                    closeLightbox();
                    onEnquirePiece(activeLightboxPhoto);
                  }}
                >
                  <span>Enquire in Store</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </MetalButton>

                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#43331c] px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#c8c0b2] uppercase transition-colors hover:border-[#d8b56a] hover:text-[#f4dfaa] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close Preview</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
