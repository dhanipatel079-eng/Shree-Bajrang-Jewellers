import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Gem,
  MapPin,
  Phone,
  RotateCcw,
  Sparkles,
  Star,
  Store,
  Truck,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Endless, { type EndlessItem } from "@/components/ui/endless";
import { Button } from "@/components/ui/button";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";
import GlyphPortal from "@/components/ui/glyph-portal";
import { GalleryPage, type GalleryPhoto } from "@/src/components/GalleryPage";
import { StoreNamePage } from "@/src/components/StoreNamePage";

interface JewelleryPiece {
  id: string;
  title: string;
  category: "Bridal Gold" | "Bangles" | "Earrings" | "Daily & Festive";
  purity: string;
  description: string;
  src: string;
  alt: string;
}

const STORE_PHONE_DISPLAY = "099207 77398";
const STORE_PHONE_HREF = "tel:09920777398";
const STORE_ADDRESS =
  "Jogalekar Nalla Rd, Dharavi Slums, Laxmi Baug, Dharavi, Mumbai, Maharashtra 400017";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Shree+Bajrang+Jewellers%2C+Jogalekar+Nalla+Road%2C+Dharavi%2C+Mumbai+400017";

const JEWELLERY_COLLECTION: JewelleryPiece[] = [
  {
    id: "bridal-choker",
    title: "Heritage Bridal Choker",
    category: "Bridal Gold",
    purity: "22K Hallmarked Gold",
    description:
      "Intricate hand-worked bridal choker accented with traditional pearl drops and kundan craftsmanship for wedding occasions.",
    src: "/src/assets/images/gold_bridal_necklace_1796918526911.jpg",
    alt: "22K handcrafted gold bridal choker necklace on dark velvet",
  },
  {
    id: "carved-kadas",
    title: "Carved Gold Kadas & Bangles",
    category: "Bangles",
    purity: "22K Hallmarked Gold",
    description:
      "Traditional stacked bangles and hinged kadas featuring fine floral engraving and heirloom gold finish.",
    src: "/src/assets/images/gold_bangles_set_1796918526611.jpg",
    alt: "Handcrafted 22k gold carved Indian bangles and kadas",
  },
  {
    id: "jhumka-drops",
    title: "Diamond Accent Jhumkas",
    category: "Earrings",
    purity: "22K Gold & Diamonds",
    description:
      "Classic bell-shaped jhumka earrings with delicate filigree domes, diamond-set borders, and suspended gold drops.",
    src: "/src/assets/images/diamond_gold_earrings_1796918526076.jpg",
    alt: "Traditional 22k gold jhumka drop earrings with diamond accents",
  },
  {
    id: "signature-mangalsutra",
    title: "Filigree Diamond Mangalsutra",
    category: "Daily & Festive",
    purity: "22K Gold & Black Beads",
    description:
      "Balanced everyday-to-festive mangalsutra featuring fine gold links, traditional black beads, and a diamond centerpiece.",
    src: "/src/assets/images/gold_mangalsutra_pendant_1796918525960.jpg",
    alt: "22K gold and black bead mangalsutra pendant necklace",
  },
  {
    id: "maang-tikka-ring",
    title: "Bridal Maang Tikka & Solitaire Ring",
    category: "Bridal Gold",
    purity: "22K & 18K Gold",
    description:
      "Ornate pearl-fringed bridal headpiece paired with classic solitaire engagement and gifting rings.",
    src: "/src/assets/images/gold_maang_tikka_ring_1796918527948.jpg",
    alt: "22K gold bridal maang tikka and classic solitaire gold ring",
  },
  {
    id: "showroom-sets",
    title: "Complete Bridal Showcase Sets",
    category: "Bridal Gold",
    purity: "In-Store Viewing",
    description:
      "Visit our Dharavi showroom to inspect full layered rani haars, bridal necklaces, and custom matching sets in person.",
    src: "/src/assets/images/storefront_jewellery_hero_1796918526893.jpg",
    alt: "Shree Bajrang Jewellers showroom vitrines with layered gold necklaces",
  },
];

const CATEGORIES = [
  "All Pieces",
  "Bridal Gold",
  "Bangles",
  "Earrings",
  "Daily & Festive",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export default function App() {
  const [activePage, setActivePage] = useState<"home" | "gallery" | "name">(() => {
    if (typeof window === "undefined") return "home";
    if (window.location.hash === "#/gallery") return "gallery";
    if (window.location.hash === "#/name") return "name";
    return "home";
  });
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All Pieces");
  const [selectedPiece, setSelectedPiece] = useState<{
    title: string;
    category: string;
    src: string;
    alt: string;
    description: string;
  } | null>(null);
  const [pieceZoom, setPieceZoom] = useState<number>(1);
  const [copiedField, setCopiedField] = useState<"address" | "phone" | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [portalFont, setPortalFont] = useState<string>("sans-serif");

  useEffect(() => {
    let active = true;
    const resolveFont = () => {
      try {
        if (document.fonts.check('700 100px "Plus Jakarta Sans"', "BAJRANG")) {
          if (active) setPortalFont('"Plus Jakarta Sans", sans-serif');
        }
      } catch {
        // Fallback stays "sans-serif"
      }
    };
    resolveFont();
    void document.fonts.ready.then(resolveFont);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#/gallery") {
        setActivePage("gallery");
      } else if (window.location.hash === "#/name") {
        setActivePage("name");
      } else {
        setActivePage("home");
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const openGalleryPage = () => {
    setActivePage("gallery");
    if (window.location.hash !== "#/gallery") {
      window.history.pushState(null, "", "#/gallery");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openNamePage = () => {
    setActivePage("name");
    if (window.location.hash !== "#/name") {
      window.history.pushState(null, "", "#/name");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openPieceModal = (piece: {
    title: string;
    category: string;
    src: string;
    alt: string;
    description: string;
  }) => {
    setPieceZoom(1);
    setSelectedPiece(piece);
  };

  const closePieceModal = () => {
    setSelectedPiece(null);
    setPieceZoom(1);
  };

  const navigateHomeSection = (sectionId?: string) => {
    setActivePage("home");
    if (sectionId) {
      window.history.pushState(null, "", `#${sectionId}`);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 40);
    } else {
      window.history.pushState(null, "", "#home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const galleryPhotos: GalleryPhoto[] = JEWELLERY_COLLECTION.map((piece) => ({
    id: piece.id,
    title: piece.title,
    category: piece.id === "showroom-sets" ? "Showroom" : piece.category,
    purity: piece.purity,
    caption: piece.description,
    src: piece.src,
    alt: piece.alt,
  }));

  const filteredPieces =
    activeCategory === "All Pieces"
      ? JEWELLERY_COLLECTION
      : JEWELLERY_COLLECTION.filter((item) => item.category === activeCategory);

  const handleCopy = async (text: string, field: "address" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  };

  const handleEndlessSelect = (item: EndlessItem) => {
    const matched = JEWELLERY_COLLECTION.find((piece) => piece.src === item.src);
    openPieceModal({
      title: matched?.title || item.label || "Signature Gold Jewellery",
      category: matched?.category || item.category || "In-Store Collection",
      src: item.src,
      alt: matched?.alt || item.alt || "Jewellery piece at Shree Bajrang Jewellers",
      description:
        matched?.description ||
        "Available for personal inspection and pricing enquiries at Shree Bajrang Jewellers in Dharavi, Mumbai.",
    });
  };

  return (
    <div className="min-h-screen bg-[#090909] text-[#f6f0e4]">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#3a2d19] bg-[#090909]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateHomeSection("home");
            }}
            className="font-serif text-lg font-semibold tracking-[0.14em] text-[#f4dfaa] uppercase whitespace-nowrap shrink-0 sm:text-xl"
          >
            Shree Bajrang Jewellers
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#d6cec0]"
          >
            <a
              href="#showcase"
              onClick={(e) => {
                e.preventDefault();
                navigateHomeSection("showcase");
              }}
              className="transition-colors hover:text-[#d8b56a] whitespace-nowrap shrink-0"
            >
              3D Showcase
            </a>
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                navigateHomeSection("collections");
              }}
              className="transition-colors hover:text-[#d8b56a] whitespace-nowrap shrink-0"
            >
              Collections
            </a>
            <a
              href="#/name"
              onClick={(e) => {
                e.preventDefault();
                openNamePage();
              }}
              className={`transition-colors hover:text-[#d8b56a] whitespace-nowrap shrink-0 ${
                activePage === "name" ? "text-[#d8b56a] underline underline-offset-4" : ""
              }`}
            >
              Our Name
            </a>
            <a
              href="#/gallery"
              onClick={(e) => {
                e.preventDefault();
                openGalleryPage();
              }}
              className={`transition-colors hover:text-[#d8b56a] whitespace-nowrap shrink-0 ${
                activePage === "gallery" ? "text-[#d8b56a] underline underline-offset-4" : ""
              }`}
            >
              Gallery
            </a>
            <a
              href="#visit"
              onClick={(e) => {
                e.preventDefault();
                navigateHomeSection("visit");
              }}
              className="transition-colors hover:text-[#d8b56a] whitespace-nowrap shrink-0"
            >
              Visit Us
            </a>
          </nav>

          <LiquidButton
            asChild
            size="sm"
            className="text-xs font-medium tracking-[0.12em] text-[#f4dfaa] uppercase shrink-0"
          >
            <a href={STORE_PHONE_HREF}>
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Store</span>
            </a>
          </LiquidButton>
        </div>
      </header>

      {activePage === "name" ? (
        <main>
          <StoreNamePage
            storePhoneDisplay={STORE_PHONE_DISPLAY}
            storePhoneHref={STORE_PHONE_HREF}
            storeAddress={STORE_ADDRESS}
            mapsUrl={MAPS_URL}
            onBackHome={() => navigateHomeSection()}
            onOpenGallery={openGalleryPage}
          />
        </main>
      ) : activePage === "gallery" ? (
        <main>
          <GalleryPage
            photos={galleryPhotos}
            storePhoneDisplay={STORE_PHONE_DISPLAY}
            storePhoneHref={STORE_PHONE_HREF}
            mapsUrl={MAPS_URL}
            onBackHome={() => navigateHomeSection()}
            onEnquirePiece={(photo) =>
              openPieceModal({
                title: photo.title,
                category: photo.category,
                src: photo.src,
                alt: photo.alt,
                description: photo.caption,
              })
            }
          />
        </main>
      ) : (
      <main>
        {/* Section 1: Opening GlyphPortal + Storefront Hero Split */}
        <div id="home" data-bajrang-portal className="border-b border-[#2b2113] bg-[#090909]">
          <style>{`
            [data-bajrang-portal] [data-gp-content] {
              padding: 0;
              display: block;
              background: transparent;
            }
            [data-bajrang-portal] [data-gp-caption] {
              inset: calc(var(--gp-word-bottom, 50%) + 78px) 24px auto;
              justify-content: center;
            }
            [data-bajrang-portal] [data-gp-hint] {
              display: none;
            }
            [data-bajrang-portal] [data-gp-enter] {
              min-height: 44px;
              padding: 0 22px;
              gap: 14px;
              border: 1px solid #8c6a32;
              background: rgba(18, 15, 10, 0.9);
              color: #f4dfaa;
              font-size: 12px;
              font-weight: 600;
              letter-spacing: 0.14em;
              text-transform: uppercase;
              transition: border-color 0.2s, background-color 0.2s, color 0.2s;
            }
            [data-bajrang-portal] [data-gp-enter]:hover {
              border-color: #d8b56a;
              background: #d8b56a;
              color: #17120a;
            }
            [data-bajrang-portal] [data-gp-touch-picker] {
              top: auto;
              bottom: 18px;
              left: 50%;
            }
            [data-bajrang-portal] [data-gp-select] {
              border-color: #594525;
              background: #12100c;
              color: #f4dfaa;
              font-size: 12px;
            }
          `}</style>

          <GlyphPortal
            word="BAJRANG"
            fontFamily={portalFont}
            fontWeight={700}
            scrollLength={2.0}
            interactive
            enterLabel="Enter Storefront"
            style={{
              "--gp-paper": "#090909",
              "--gp-ink": "#d8b56a",
              "--gp-field": "#120e08",
              "--gp-foreground": "#f6f0e4",
            }}
            background={
              <div
                className="absolute inset-0"
                style={{ transform: "scale(var(--gp-field-scale, 1))" }}
              >
                <img
                  src="/src/assets/images/storefront_jewellery_hero_1796918526893.jpg"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-80"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(216, 181, 106, 0.24) 0%, rgba(16, 12, 7, 0.72) 56%, rgba(9, 9, 9, 0.94) 100%)",
                  }}
                />
              </div>
            }
            front={
              <>
                <p
                  className="pointer-events-none absolute inset-x-6 m-0 text-center font-serif text-xl tracking-[0.34em] text-[#f4dfaa] uppercase sm:text-2xl"
                  style={{ bottom: "calc(100% - var(--gp-word-top, 35%) + 26px)" }}
                >
                  Shree
                </p>
                <p
                  className="pointer-events-none absolute inset-x-6 m-0 text-center text-xs font-medium tracking-[0.28em] text-[#d8b56a] uppercase sm:text-sm"
                  style={{ top: "calc(var(--gp-word-bottom, 50%) + 26px)" }}
                >
                  Jewellers · Dharavi, Mumbai
                </p>
                <span className="pointer-events-none absolute inset-x-6 bottom-7 text-center text-[11px] tracking-[0.16em] text-[#8e8577] uppercase">
                  Hover or tap any letter, then scroll inside ↓
                </span>
              </>
            }
          >
            <section className="relative flex min-h-[100svh] items-center bg-[radial-gradient(ellipse_at_12%_28%,rgba(47,33,14,0.65)_0%,transparent_52%),linear-gradient(125deg,rgba(9,9,9,0.72)_0%,rgba(21,17,11,0.8)_55%,rgba(8,8,8,0.88)_100%)]">
              <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-10 px-6 py-14 lg:grid-cols-12 lg:gap-14 lg:px-10 lg:py-20">
                <div className="flex flex-col justify-center lg:col-span-6">
                  <p className="text-xs font-medium tracking-[0.26em] text-[#d8b56a] uppercase">
                    A trusted jewellery store in Dharavi
                  </p>
                  <h1 className="mt-5 font-serif text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02] font-normal tracking-tight text-[#f4dfaa] [text-wrap:balance]">
                    Timeless
                    <span className="block text-white">Elegance.</span>
                  </h1>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[#c8c0b2]">
                    Welcome to Shree Bajrang Jewellers. Visit our store on Jogalekar Nalla Road in
                    Dharavi, Mumbai, for a personal, in-store gold and bridal jewellery shopping
                    experience.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <div className="relative inline-flex items-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(216,181,106,0.32)_0%,transparent_72%)] blur-md"
                      />
                      <LiquidButton
                        asChild
                        size="xl"
                        className="text-xs font-semibold tracking-[0.14em] text-[#fff6dc] uppercase shrink-0"
                      >
                        <a href={STORE_PHONE_HREF}>
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>Call Now</span>
                        </a>
                      </LiquidButton>
                    </div>

                    <LiquidButton
                      asChild
                      size="lg"
                      className="text-xs font-medium tracking-[0.14em] text-[#f4dfaa] uppercase shrink-0"
                    >
                      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                        <span>Get Directions</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </LiquidButton>
                  </div>

                  {/* Clean unboxed proof row — zero pills */}
                  <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#332716] pt-6 text-sm text-[#d6cec0]">
                    <div className="flex items-center gap-1 text-[#d8b56a]" aria-label="Rated 4.8 out of 5 stars">
                      <Star className="h-4 w-4 fill-[#d8b56a]" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-[#d8b56a]" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-[#d8b56a]" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-[#d8b56a]" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-[#d8b56a]" aria-hidden="true" />
                    </div>
                    <span className="font-semibold tabular-nums text-[#f4dfaa]">4.8 / 5</span>
                    <span aria-hidden="true" className="text-[#6d5c42]">
                      ·
                    </span>
                    <span className="tabular-nums text-[#b9b1a2]">10 Google reviews</span>
                    <span aria-hidden="true" className="text-[#6d5c42]">
                      ·
                    </span>
                    <span className="text-[#b9b1a2]">Opens 10:00 AM</span>
                  </div>
                </div>

                <div className="flex items-stretch lg:col-span-6">
                  <div className="relative w-full border border-[#75592b] bg-[#14110c] p-3">
                    <div className="relative h-full w-full overflow-hidden bg-[#100d09]">
                      {!heroImgFailed ? (
                        <img
                          src="/src/assets/images/storefront_jewellery_hero_1796918526893.jpg"
                          alt="Shree Bajrang Jewellers storefront display in Dharavi, Mumbai"
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImgFailed(true)}
                          className="h-80 w-full object-cover sm:h-96 lg:h-full lg:min-h-[440px]"
                        />
                      ) : (
                        <div className="flex h-80 w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle,#2c2010,#0f0d0a)] p-8 text-center sm:h-96 lg:h-full lg:min-h-[440px]">
                          <Gem className="h-10 w-10 text-[#d8b56a]" aria-hidden="true" />
                          <p className="font-serif text-2xl text-[#f4dfaa]">Shree Bajrang Jewellers</p>
                          <p className="text-xs tracking-widest text-[#b9b1a2] uppercase">
                            Jogalekar Nalla Rd · Dharavi, Mumbai
                          </p>
                        </div>
                      )}

                      {/* Top-right Zoom button on Hero storefront photograph */}
                      {!heroImgFailed && (
                        <button
                          type="button"
                          onClick={() =>
                            openPieceModal({
                              title: "Shree Bajrang Jewellers Showroom",
                              category: "Dharavi Storefront",
                              src: "/src/assets/images/storefront_jewellery_hero_1796918526893.jpg",
                              alt: "Shree Bajrang Jewellers storefront display in Dharavi, Mumbai",
                              description:
                                "Visit our showroom on Jogalekar Nalla Road, Laxmi Baug, Dharavi, Mumbai, to view our bridal gold and heritage collections in person.",
                            })
                          }
                          aria-label="Zoom storefront image"
                          className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 border border-[#d8b56a]/80 bg-[#090909]/85 px-3 py-1.5 text-xs font-medium tracking-wider text-[#f4dfaa] uppercase transition-colors hover:bg-[#d8b56a] hover:text-[#17120a] cursor-pointer"
                        >
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Zoom</span>
                        </button>
                      )}

                      {/* Measured bottom gradient scrim + LiquidButton over illuminated vitrines */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center px-4">
                        <LiquidButton
                          asChild
                          size="xl"
                          className="text-xs font-semibold tracking-[0.14em] text-[#fff8e4] uppercase"
                        >
                          <a href="#showcase">
                            <Sparkles className="h-4 w-4" aria-hidden="true" />
                            <span>Explore 3D Showcase</span>
                          </a>
                        </LiquidButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </GlyphPortal>
        </div>

        {/* Section 2: Endless 3D GSAP Animation Showcase */}
        <section id="showcase" className="relative border-b border-[#2b2113] bg-[#050504]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 border-b border-[#261d11] px-6 py-5 sm:flex-row sm:items-center lg:px-10">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#d8b56a] uppercase">
                Interactive 3D Jewellery Corridor
              </p>
              <p className="mt-1 text-sm text-[#b9b1a2]">
                Select any passing piece in the corridor to inspect details or enquire directly.
              </p>
            </div>
            <span className="text-xs tracking-wider text-[#9c8e77] tabular-nums whitespace-nowrap">
              12 Floating Planes · 22K Gold Showcase
            </span>
          </div>

          <Endless
            eyebrow="Shree Bajrang Jewellers"
            title="Timeless Craft"
            caption="22K Gold · Bridal Heritage · Dharavi, Mumbai"
            showControls
            onSelectItem={handleEndlessSelect}
          />
        </section>

        {/* Section 3: Curated Jewellery Collections + Store Services */}
        <section id="collections" className="border-b border-[#2b2113] py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[#2b2113] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.26em] text-[#d8b56a] uppercase">
                  In-Store Collection
                </p>
                <h2 className="mt-3 font-serif text-3xl font-normal text-[#f4dfaa] sm:text-4xl [text-wrap:balance]">
                  Crafted for Weddings &amp; Everyday Grace
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={openGalleryPage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#d8b56a] uppercase underline underline-offset-4 transition-colors hover:text-[#f4dfaa] cursor-pointer"
                  >
                    <span>Open Image Gallery</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={openNamePage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#d8b56a] uppercase underline underline-offset-4 transition-colors hover:text-[#f4dfaa] cursor-pointer"
                  >
                    <span>Our Name &amp; Heritage</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Functional Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter jewellery by category"
                className="flex flex-wrap items-center gap-1.5 border border-[#3a2d19] bg-[#12100c] p-1.5"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-[#d8b56a] text-[#17120a]"
                          : "text-[#c8c0b2] hover:text-[#f4dfaa]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Uniform 3-Column Jewellery Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPieces.map((piece) => (
                <article
                  key={piece.id}
                  className="group flex flex-col border border-[#352816] bg-[#12100c] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#75592b]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#0c0a08]">
                    <img
                      src={piece.src}
                      alt={piece.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#b9b1a2]">
                        <span className="uppercase tracking-wider text-[#d8b56a]">
                          {piece.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{piece.purity}</span>
                      </div>
                      <h3 className="mt-2.5 font-serif text-2xl font-normal text-[#f4dfaa]">
                        {piece.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#b9b1a2]">
                        {piece.description}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#2c2214] pt-4">
                      <MetalButton
                        type="button"
                        variant="gold"
                        fullWidth
                        onClick={() =>
                          openPieceModal({
                            title: piece.title,
                            category: piece.category,
                            src: piece.src,
                            alt: piece.alt,
                            description: piece.description,
                          })
                        }
                      >
                        <span>Enquire in Store</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </MetalButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Store Services Strip */}
            <div id="services" className="mt-20 border-t border-[#2b2113] pt-16">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-medium tracking-[0.26em] text-[#d8b56a] uppercase">
                  Welcome
                </p>
                <h2 className="mt-3 font-serif text-3xl font-normal text-[#f4dfaa] sm:text-4xl">
                  Shree Bajrang Jewellers Services
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#b9b1a2]">
                  Your neighbourhood jewellery store on Jogalekar Nalla Road in Dharavi, Mumbai.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                <article className="border border-[#43331c] bg-gradient-to-br from-[#17140e] to-[#0e0c09] p-8 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#594525] text-[#d8b56a]">
                    <Store className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-[#f4dfaa]">
                    In-store Shopping
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a2]">
                    Visit our shop and explore handcrafted 22k gold and bridal jewellery in person.
                  </p>
                </article>

                <article className="border border-[#43331c] bg-gradient-to-br from-[#17140e] to-[#0e0c09] p-8 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#594525] text-[#d8b56a]">
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-[#f4dfaa]">
                    Delivery
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a2]">
                    Delivery service is listed on our Google Business profile. Call to confirm
                    availability and details.
                  </p>
                </article>

                <article className="border border-[#43331c] bg-gradient-to-br from-[#17140e] to-[#0e0c09] p-8 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#594525] text-[#d8b56a]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-[#f4dfaa]">
                    Personal Enquiries
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a2]">
                    Contact the store directly for product, gold rate, custom order, and
                    availability enquiries.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Visit Us & Store Details */}
        <section
          id="visit"
          className="bg-gradient-to-b from-[#13100b] to-[#090909] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-medium tracking-[0.26em] text-[#d8b56a] uppercase">
                Find Our Store
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-[#f4dfaa] sm:text-4xl">
                Visit Us in Dharavi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b9b1a2]">
                We look forward to welcoming you at Shree Bajrang Jewellers.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2">
              <div className="border border-[#4c3a20] bg-[#100f0c] p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4 border-b border-[#2e2416] pb-5">
                  <div className="flex gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#d8b56a]" aria-hidden="true" />
                    <div>
                      <p className="font-serif text-lg text-[#f4dfaa]">Store Address</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#d6cec0]">
                        {STORE_ADDRESS}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(STORE_ADDRESS, "address")}
                    className="inline-flex items-center gap-1.5 border border-[#43331c] px-3 py-1.5 text-xs text-[#d6cec0] transition-colors hover:border-[#d8b56a] hover:text-[#f4dfaa] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === "address" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#d8b56a]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-[#2e2416] py-5">
                  <div className="flex gap-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#d8b56a]" aria-hidden="true" />
                    <div>
                      <p className="font-serif text-lg text-[#f4dfaa]">Phone</p>
                      <a
                        href={STORE_PHONE_HREF}
                        className="mt-1 inline-block text-sm font-medium tabular-nums text-[#d6cec0] transition-colors hover:text-[#d8b56a]"
                      >
                        {STORE_PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(STORE_PHONE_DISPLAY, "phone")}
                    className="inline-flex items-center gap-1.5 border border-[#43331c] px-3 py-1.5 text-xs text-[#d6cec0] transition-colors hover:border-[#d8b56a] hover:text-[#f4dfaa] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#d8b56a]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex gap-4 border-b border-[#2e2416] py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#d8b56a]" aria-hidden="true" />
                  <div>
                    <p className="font-serif text-lg text-[#f4dfaa]">Store Hours</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#d6cec0]">
                      Google listing shows opening at 10:00 AM. Please call to confirm today&apos;s
                      closing time.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 pt-5">
                  <Star className="mt-0.5 h-5 w-5 shrink-0 text-[#d8b56a]" aria-hidden="true" />
                  <div>
                    <p className="font-serif text-lg text-[#f4dfaa]">Google Rating</p>
                    <p className="mt-1 text-sm tabular-nums text-[#d6cec0]">
                      4.8 out of 5 · 10 reviews
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center border border-[#4c3a20] bg-[radial-gradient(circle_at_center,#2d2211_0%,#11100d_72%)] p-8 text-center sm:p-10">
                <div className="flex h-14 w-14 items-center justify-center border border-[#8c6a32] bg-[#16130d] text-[#d8b56a]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-3xl font-normal text-[#f4dfaa]">
                  Shree Bajrang Jewellers
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#b9b1a2]">
                  Jogalekar Nalla Road, Laxmi Baug, Dharavi, Mumbai 400017
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#d8b56a] bg-[#d8b56a] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#17120a] uppercase transition-colors hover:bg-[#e5c782] whitespace-nowrap shrink-0"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <LiquidButton
                    asChild
                    size="lg"
                    className="text-xs font-medium tracking-[0.14em] text-[#f4dfaa] uppercase shrink-0"
                  >
                    <a href={STORE_PHONE_HREF}>
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>099207 77398</span>
                    </a>
                  </LiquidButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      )}

      <footer className="border-t border-[#261d11] bg-[#090909] py-10 text-center">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-serif text-lg tracking-[0.18em] text-[#f4dfaa] uppercase">
            Shree Bajrang Jewellers
          </p>
          <p className="mt-2 text-xs text-[#8e8577]">
            Dharavi, Mumbai{" "}
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>{" "}
            <a href={STORE_PHONE_HREF} className="tabular-nums hover:text-[#d8b56a]">
              {STORE_PHONE_DISPLAY}
            </a>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>{" "}
            <button
              type="button"
              onClick={openNamePage}
              className="text-[#d8b56a] hover:text-[#f4dfaa] underline underline-offset-4 cursor-pointer"
            >
              Our Name
            </button>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>{" "}
            <button
              type="button"
              onClick={openGalleryPage}
              className="text-[#d8b56a] hover:text-[#f4dfaa] underline underline-offset-4 cursor-pointer"
            >
              Image Gallery
            </button>
          </p>
          <p className="mt-4 text-xs text-[#6d6558]">© 2026 Shree Bajrang Jewellers</p>
        </div>
      </footer>

      {/* Interactive Jewellery Piece Inspection & Store Enquiry Modal with Zoom & Close Buttons */}
      {selectedPiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="piece-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={closePieceModal}
        >
          <div
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden border border-[#594525] bg-[#12100c] sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Toolbar: Zoom Out, Zoom In, Reset, and Close Button */}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPieceZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                disabled={pieceZoom <= 1}
                aria-label="Zoom out"
                className="inline-flex h-8 items-center gap-1 border border-[#43331c] bg-[#090909]/90 px-2.5 text-xs text-[#f4dfaa] transition-colors hover:border-[#d8b56a] disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setPieceZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                disabled={pieceZoom >= 2.5}
                aria-label="Zoom in"
                className="inline-flex h-8 items-center gap-1 border border-[#43331c] bg-[#090909]/90 px-2.5 text-xs text-[#f4dfaa] transition-colors hover:border-[#d8b56a] disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom</span>
              </button>

              {pieceZoom > 1 && (
                <button
                  type="button"
                  onClick={() => setPieceZoom(1)}
                  aria-label="Reset zoom"
                  className="inline-flex h-8 items-center gap-1 border border-[#43331c] bg-[#090909]/90 px-2 text-xs tabular-nums text-[#d8b56a] hover:border-[#d8b56a] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{pieceZoom.toFixed(1)}x</span>
                </button>
              )}

              <button
                type="button"
                onClick={closePieceModal}
                aria-label="Close jewellery details"
                className="inline-flex h-8 items-center gap-1 border border-[#d8b56a] bg-[#d8b56a] px-3 text-xs font-semibold tracking-wider text-[#17120a] uppercase transition-colors hover:bg-[#e5c782] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="aspect-[3/4] w-full overflow-auto bg-[#090909]">
              <img
                src={selectedPiece.src}
                alt={selectedPiece.alt}
                referrerPolicy="no-referrer"
                onClick={() => setPieceZoom((z) => (z < 2 ? Number((z + 0.5).toFixed(1)) : 1))}
                style={{ transform: `scale(${pieceZoom})` }}
                className="h-full w-full origin-center object-cover transition-transform duration-200 cursor-zoom-in"
              />
            </div>

            <div className="flex flex-col justify-between p-6 pt-14 sm:p-8 sm:pt-14">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#d8b56a] uppercase">
                  {selectedPiece.category}
                </p>
                <h3
                  id="piece-modal-title"
                  className="mt-2 font-serif text-2xl font-normal text-[#f4dfaa] sm:text-3xl"
                >
                  {selectedPiece.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#c8c0b2]">
                  {selectedPiece.description}
                </p>
                <div className="mt-5 border-t border-[#2e2416] pt-4 text-xs leading-relaxed text-[#9c8e77]">
                  Available for personal viewing, gold weight verification, and pricing enquiry at
                  our Dharavi showroom.
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <LiquidButton
                  asChild
                  size="lg"
                  className="w-full text-xs font-semibold tracking-[0.14em] text-[#f4dfaa] uppercase"
                >
                  <a href={STORE_PHONE_HREF}>
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call {STORE_PHONE_DISPLAY}</span>
                  </a>
                </LiquidButton>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#594525] px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#f4dfaa] uppercase transition-colors hover:border-[#d8b56a] whitespace-nowrap"
                >
                  <span>Visit Dharavi Store</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Button variant="ghost" size="sm" onClick={closePieceModal}>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
