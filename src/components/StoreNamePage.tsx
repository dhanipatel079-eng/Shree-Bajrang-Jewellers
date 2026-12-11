import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Star,
  Store,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";

interface StoreNamePageProps {
  storePhoneDisplay: string;
  storePhoneHref: string;
  storeAddress: string;
  mapsUrl: string;
  onBackHome: () => void;
  onOpenGallery: () => void;
}

export function StoreNamePage({
  storePhoneDisplay,
  storePhoneHref,
  storeAddress,
  mapsUrl,
  onBackHome,
  onOpenGallery,
}: StoreNamePageProps) {
  const [zoomModalOpen, setZoomModalOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const closeZoomModal = () => {
    setZoomModalOpen(false);
    setZoomLevel(1);
  };

  return (
    <div className="bg-[#090909] text-[#f6f0e4]">
      {/* Page Hero */}
      <section className="border-b border-[#2b2113] bg-[radial-gradient(ellipse_at_15%_25%,#2d1f0d_0%,transparent_50%),linear-gradient(125deg,#090909_0%,#14100a_60%,#080808_100%)] py-12 lg:py-20">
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
              <span>Storefront</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#f4dfaa]">Our Name &amp; Heritage</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.26em] text-[#d8b56a] uppercase">
                Store Identity &amp; Legacy
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.03] font-normal text-[#f4dfaa] [text-wrap:balance]">
                Shree Bajrang
                <span className="block text-white">Jewellers</span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#c8c0b2]">
                Rooted in Dharavi, Mumbai, our name stands for devotional honesty, clear weight
                and purity assurance, and warm neighbourhood hospitality. Families visit us on
                Jogalekar Nalla Road for wedding trousseaus, festive gold, and everyday ornaments.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LiquidButton
                  asChild
                  size="xl"
                  className="text-xs font-semibold tracking-[0.14em] text-[#fff6dc] uppercase shrink-0"
                >
                  <a href={storePhoneHref}>
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {storePhoneDisplay}</span>
                  </a>
                </LiquidButton>

                <MetalButton type="button" variant="gold" onClick={onOpenGallery}>
                  <span>Open Image Gallery</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </MetalButton>
              </div>
            </div>

            <div className="flex items-stretch lg:col-span-6">
              <div className="relative w-full border border-[#75592b] bg-[#14110c] p-3">
                <div className="relative h-full w-full overflow-hidden bg-[#100d09]">
                  <img
                    src="/src/assets/images/storefront_jewellery_hero_1796918526893.jpg"
                    alt="Shree Bajrang Jewellers showroom vitrines in Dharavi, Mumbai"
                    referrerPolicy="no-referrer"
                    className="h-80 w-full object-cover sm:h-96 lg:h-full lg:min-h-[420px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  />
                  <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setZoomLevel(1.5);
                        setZoomModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 border border-[#d8b56a] bg-[#090909]/90 px-4 py-2 text-xs font-medium tracking-wider text-[#f4dfaa] uppercase transition-colors hover:bg-[#d8b56a] hover:text-[#17120a] cursor-pointer"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zoom Storefront</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="border-b border-[#2b2113] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="border border-[#43331c] bg-[#12100c] p-8">
              <ShieldCheck className="h-6 w-6 text-[#d8b56a]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-2xl text-[#f4dfaa]">
                Transparent Purity
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a2]">
                Every gold necklace, kada, jhumka, and ring is presented with clear weight and
                purity details before purchase.
              </p>
            </article>

            <article className="border border-[#43331c] bg-[#12100c] p-8">
              <Store className="h-6 w-6 text-[#d8b56a]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-2xl text-[#f4dfaa]">
                Neighbourhood Trust
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a2]">
                Serving Dharavi and Laxmi Baug families with a 4.8 out of 5 Google rating across
                in-person consultations.
              </p>
            </article>

            <article className="border border-[#43331c] bg-[#12100c] p-8">
              <Clock className="h-6 w-6 text-[#d8b56a]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-2xl text-[#f4dfaa]">
                Personal Enquiries
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a2]">
                Opens at 10:00 AM. Call {storePhoneDisplay} ahead for daily closing hours, custom
                orders, or delivery availability.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Store Location Strip */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#d8b56a] uppercase">
              <Star className="h-3.5 w-3.5 fill-[#d8b56a]" aria-hidden="true" />
              <span>4.8 / 5 Google Rating</span>
            </p>
            <p className="mt-2 text-sm text-[#d6cec0]">{storeAddress}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#8c6a32] px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[#f4dfaa] uppercase transition-colors hover:border-[#d8b56a] whitespace-nowrap"
            >
              <MapPin className="h-3.5 w-3.5 text-[#d8b56a]" aria-hidden="true" />
              <span>Open Google Maps</span>
            </a>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 border border-[#43331c] px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[#c8c0b2] uppercase transition-colors hover:border-[#d8b56a] hover:text-[#f4dfaa] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back Home</span>
            </button>
          </div>
        </div>
      </section>

      {/* Storefront Zoom Modal with Zoom In / Zoom Out & Close Button */}
      {zoomModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shree Bajrang Jewellers Storefront Zoom"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={closeZoomModal}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col border border-[#594525] bg-[#100e0b]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2b2113] px-4 py-3">
              <p className="font-serif text-lg text-[#f4dfaa]">
                Shree Bajrang Jewellers Showroom
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  disabled={zoomLevel <= 1}
                  className="inline-flex h-9 items-center gap-1.5 border border-[#594525] bg-[#090909] px-3 text-xs font-medium text-[#f4dfaa] transition-colors hover:border-[#d8b56a] disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom Out</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                  disabled={zoomLevel >= 2.5}
                  className="inline-flex h-9 items-center gap-1.5 border border-[#594525] bg-[#090909] px-3 text-xs font-medium text-[#f4dfaa] transition-colors hover:border-[#d8b56a] disabled:opacity-40 cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom In</span>
                </button>

                {zoomLevel > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoomLevel(1)}
                    className="inline-flex h-9 items-center gap-1.5 border border-[#594525] bg-[#090909] px-3 text-xs font-medium tabular-nums text-[#d8b56a] hover:border-[#d8b56a] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{zoomLevel.toFixed(1)}x</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={closeZoomModal}
                  className="inline-flex h-9 items-center gap-1.5 border border-[#d8b56a] bg-[#d8b56a] px-3.5 text-xs font-semibold tracking-wider text-[#17120a] uppercase hover:bg-[#e5c782] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="flex max-h-[75vh] items-center justify-center overflow-auto bg-[#070605] p-4">
              <img
                src="/src/assets/images/storefront_jewellery_hero_1796918526893.jpg"
                alt="Shree Bajrang Jewellers showroom vitrines in Dharavi, Mumbai"
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${zoomLevel})` }}
                className="max-h-[68vh] w-full origin-center object-contain transition-transform duration-200"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
