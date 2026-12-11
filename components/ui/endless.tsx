"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { Globe, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export interface EndlessItem {
  src: string;
  alt?: string;
  label?: string;
  category?: string;
}

export interface EndlessProps {
  items?: (string | EndlessItem)[];
  title?: string;
  eyebrow?: string;
  caption?: string;
  className?: string;
  showControls?: boolean;
  onSelectItem?: (item: EndlessItem, index: number) => void;
}

const DEFAULT_IMAGES: EndlessItem[] = [
  {
    src: "/src/assets/images/gold_bridal_necklace_1796918526911.jpg",
    alt: "22K handcrafted bridal choker necklace",
    label: "Heritage Bridal Choker",
    category: "Bridal Gold",
  },
  {
    src: "/src/assets/images/gold_bangles_set_1796918526611.jpg",
    alt: "22K carved yellow gold bangles and kadas",
    label: "Carved Gold Kadas",
    category: "Bangles",
  },
  {
    src: "/src/assets/images/diamond_gold_earrings_1796918526076.jpg",
    alt: "Traditional gold jhumka earrings with diamond accents",
    label: "Diamond Jhumka Drops",
    category: "Earrings",
  },
  {
    src: "/src/assets/images/gold_mangalsutra_pendant_1796918525960.jpg",
    alt: "22K gold mangalsutra pendant necklace",
    label: "Filigree Mangalsutra",
    category: "Daily & Festive",
  },
  {
    src: "/src/assets/images/gold_maang_tikka_ring_1796918527948.jpg",
    alt: "22K gold bridal maang tikka and solitaire ring",
    label: "Bridal Maang Tikka & Ring",
    category: "Bridal Gold",
  },
  {
    src: "/src/assets/images/storefront_jewellery_hero_1796918526893.jpg",
    alt: "Shree Bajrang Jewellers showroom vitrines in Dharavi",
    label: "Dharavi Showroom Showcase",
    category: "In-Store",
  },
  {
    src: "/src/assets/images/gold_bridal_necklace_1796918526911.jpg",
    alt: "22K gold filigree bridal necklace detail",
    label: "Kundan & Pearl Necklace",
    category: "Bridal Gold",
  },
  {
    src: "/src/assets/images/gold_bangles_set_1796918526611.jpg",
    alt: "Stacked 22K gold bangle collection",
    label: "Traditional Patla Bangles",
    category: "Bangles",
  },
  {
    src: "/src/assets/images/diamond_gold_earrings_1796918526076.jpg",
    alt: "Handcrafted gold bell jhumkas",
    label: "Temple Bell Jhumkas",
    category: "Earrings",
  },
  {
    src: "/src/assets/images/gold_mangalsutra_pendant_1796918525960.jpg",
    alt: "Diamond-studded gold mangalsutra",
    label: "Signature Mangalsutra",
    category: "Daily & Festive",
  },
  {
    src: "/src/assets/images/gold_maang_tikka_ring_1796918527948.jpg",
    alt: "Gold solitaire ring and bridal headpiece",
    label: "Solitaire & Bridal Pair",
    category: "Rings",
  },
  {
    src: "/src/assets/images/storefront_jewellery_hero_1796918526893.jpg",
    alt: "Illuminated gold display cases at Shree Bajrang Jewellers",
    label: "Jogalekar Nalla Rd Boutique",
    category: "In-Store",
  },
];

const Z_FAR = -2400;
const Z_NEAR = 780;
const RANGE = Z_NEAR - Z_FAR;
const DURATION = 16;
const FADE_IN = 0.06;
const FADE_OUT = 0.04;

const css = `
.endless-root,
.endless-root *,
.endless-root *::before,
.endless-root *::after {
  box-sizing: border-box;
}

.endless-root {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 540px;
  max-height: 920px;
  overflow: hidden;
  background-color: #050504;
  color: #f6f0e4;
  user-select: none;
}

.endless-root .endless-vignette {
  position: absolute;
  inset: 0;
  z-index: 25;
  pointer-events: none;
  background: radial-gradient(circle at 50% 50%, rgba(5, 5, 4, 0.2) 0%, rgba(5, 5, 4, 0.65) 55%, rgba(5, 5, 4, 0.94) 100%);
}

.endless-root .endless-scene {
  position: absolute;
  inset: 0;
  -webkit-perspective: 1100px;
  perspective: 1100px;
  -webkit-perspective-origin: 50% 50%;
  perspective-origin: 50% 50%;
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
}

.endless-root .endless-world {
  position: absolute;
  inset: 0;
  -webkit-transform: translate3d(0, 0, 0);
  transform: translate3d(0, 0, 0);
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
}

.endless-root .endless-plane {
  position: absolute;
  top: 50%;
  left: 50%;
  background-color: #120f0b;
  border: 1px solid rgba(216, 181, 106, 0.24);
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
  transform-origin: 50% 50%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  will-change: transform;
  overflow: hidden;
}

.endless-root .endless-plane img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  -webkit-transform: translateZ(0);
  transform: translateZ(0);
}

.endless-root .endless-center {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 50;
  transform: translate(-50%, -50%);
  text-align: center;
  pointer-events: none;
  padding: 1.25rem 2rem;
}

.endless-root .endless-eyebrow {
  color: #d8b56a;
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  margin-bottom: 0.65rem;
}

.endless-root .endless-title {
  color: #f4dfaa;
  font-size: clamp(1.75rem, 3.6vw, 3.25rem);
  font-weight: 400;
  letter-spacing: 0.04em;
  line-height: 1.05;
  white-space: nowrap;
  text-shadow: 0 4px 28px rgba(0, 0, 0, 0.85);
}

.endless-root .endless-footer {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  transform: translateX(-50%);
  color: #b9b1a2;
  pointer-events: none;
}

.endless-root .endless-globe {
  display: block;
  flex-shrink: 0;
  color: #d8b56a;
}

.endless-root .endless-caption {
  color: #c8c0b2;
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: 0.06em;
  line-height: 1.3;
  text-align: center;
  white-space: nowrap;
}

/* iOS WebKit flattens nested 3D when an ancestor uses overflow: hidden. */
@supports (-webkit-touch-callout: none) {
  .endless-root {
    overflow: visible;
    -webkit-clip-path: inset(0);
    clip-path: inset(0);
  }
}
`;

function opacityForProgress(progress: number) {
  if (progress < FADE_IN) return Math.max(0, progress / FADE_IN);
  if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT);
  return 1;
}

function getLayout(containerWidth: number) {
  const width = containerWidth || window.innerWidth;
  const planeW = width < 768 ? Math.min(width * 0.28, 190) : Math.min(width * 0.23, 380);
  return {
    planeW,
    planeH: planeW * (4 / 3),
    offsetX: width * 0.33,
    angle: 24,
  };
}

export default function Endless({
  items,
  title = "Endless",
  eyebrow,
  caption = "Ideas that move brands forward",
  className,
  showControls = false,
  onSelectItem,
}: EndlessProps) {
  const rootRef = useRef<HTMLElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const tweensRef = useRef<gsap.core.Tween[]>([]);
  const [isPaused, setIsPaused] = useState(false);

  const normalizedItems = useMemo<EndlessItem[]>(() => {
    if (!items || items.length === 0) return DEFAULT_IMAGES;
    return items.map((item) => (typeof item === "string" ? { src: item, alt: "" } : item));
  }, [items]);

  const total = normalizedItems.length;

  useEffect(() => {
    const world = worldRef.current;
    const root = rootRef.current;
    if (!world || !root) return;

    const planes = Array.from(world.querySelectorAll<HTMLElement>(".endless-plane"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tweens: gsap.core.Tween[] = [];

    gsap.ticker.lagSmoothing(0);
    gsap.set(world, { force3D: true });

    const applyLayout = () => {
      const { planeW, planeH, offsetX, angle } = getLayout(root.clientWidth);
      planes.forEach((plane, index) => {
        const isLeft = index % 2 === 0;
        plane.style.width = `${planeW}px`;
        plane.style.height = `${planeH}px`;
        gsap.set(plane, {
          xPercent: -50,
          yPercent: -50,
          x: isLeft ? -offsetX : offsetX,
          y: 0,
          rotationY: isLeft ? angle : -angle,
          force3D: true,
        });
      });
    };

    applyLayout();

    planes.forEach((plane, index) => {
      const img = plane.querySelector("img") as HTMLImageElement | null;
      const startProgress = index / total;

      gsap.set(plane, { z: Z_FAR + startProgress * RANGE });
      if (img) {
        img.style.opacity = String(opacityForProgress(startProgress));
      }
      plane.style.zIndex = String(Math.round(startProgress * 1000));

      if (reduceMotion) return;

      const tween = gsap.fromTo(
        plane,
        { z: Z_FAR },
        {
          z: Z_NEAR,
          duration: DURATION,
          ease: "none",
          repeat: -1,
          immediateRender: false,
          onUpdate() {
            const progress = this.progress();
            if (img) {
              img.style.opacity = String(opacityForProgress(progress));
            }
            plane.style.zIndex = String(Math.round(progress * 1000));
          },
        },
      );

      tween.progress(startProgress);
      tweens.push(tween);
    });

    tweensRef.current = tweens;

    const handleResize = () => applyLayout();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      tweens.forEach((tween) => tween.kill());
      tweensRef.current = [];
      gsap.killTweensOf(planes);
    };
  }, [total, normalizedItems]);

  useEffect(() => {
    tweensRef.current.forEach((tween) => {
      if (isPaused) {
        tween.pause();
      } else {
        tween.resume();
      }
    });
  }, [isPaused]);

  return (
    <section
      ref={rootRef}
      className={cn("endless-root", className)}
      aria-label="Endless 3D jewellery gallery corridor"
    >
      <style>{css}</style>
      <div className="endless-scene">
        <div className="endless-world" ref={worldRef}>
          {normalizedItems.map((item, idx) => (
            <div
              className={cn(
                "endless-plane",
                onSelectItem && "cursor-pointer transition-colors hover:border-[#d8b56a]/65",
              )}
              key={`${item.src}-${idx}`}
              onClick={onSelectItem ? () => onSelectItem(item, idx) : undefined}
              role={onSelectItem ? "button" : undefined}
              tabIndex={onSelectItem ? 0 : undefined}
              onKeyDown={
                onSelectItem
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectItem(item, idx);
                      }
                    }
                  : undefined
              }
              aria-label={onSelectItem ? `Inspect ${item.label || "jewellery piece"}` : undefined}
            >
              <img
                src={item.src}
                alt={item.alt || ""}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="endless-vignette" aria-hidden="true" />

      <div className="endless-center">
        {eyebrow && <p className="endless-eyebrow">{eyebrow}</p>}
        <h2 className="endless-title font-serif">{title}</h2>
      </div>

      <div className="endless-footer">
        <Globe className="endless-globe h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
        <p className="endless-caption">{caption}</p>
      </div>

      {showControls && (
        <div className="absolute right-6 bottom-6 z-50 flex items-center gap-3">
          <LiquidButton
            type="button"
            size="sm"
            onClick={() => setIsPaused((prev) => !prev)}
            className="text-xs font-medium tracking-wider text-[#f4dfaa] uppercase whitespace-nowrap shrink-0"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume Gallery</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause Gallery</span>
              </>
            )}
          </LiquidButton>
        </div>
      )}
    </section>
  );
}

export { Endless as Component };
