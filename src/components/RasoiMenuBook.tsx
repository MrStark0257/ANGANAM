import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { ALL_DISHES } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { assetUrl, formatSampleInr } from '../lib/utils';
import type { MenuCategoryId } from '../types/menu';
import { DietaryMark } from './DietaryMark';

interface BookSpread {
  id: string;
  chipLabel: string;
  chapterTitle: string;
  hindi: string;
  regionNote: string;
  quote: string;
  image: string;
  categoryIds: MenuCategoryId[];
}

const GRANTH_SPREADS: BookSpread[] = [
  {
    id: 'cover',
    chipLabel: 'Cover',
    chapterTitle: 'Rasoi Granth — Courtyard Ledger',
    hindi: 'रसोई ग्रंथ',
    regionNote: '12+ Regions · 18 Chapters',
    quote:
      'Turn each leaf as you scroll or tap chapter pills below to browse hand-selected regional classics across India.',
    image: assetUrl('/images/hero-brass-thali.webp'),
    categoryIds: ['gujarati-regional-thalis'],
  },
  {
    id: 'breakfast-chaat',
    chipLabel: 'Breakfast & Chaat',
    chapterTitle: 'Morning Farsan & Courtyard Chaat',
    hindi: 'फ़रसाण व चाट',
    regionNote: 'Punjab · Gujarat · Banaras · Mumbai',
    quote:
      'Steamed Surti Khaman Dhokla, charcoal Bihari Litti Chokha, and crisp mint-tamarind Golgappas.',
    image: assetUrl('/images/cat-chaat.webp'),
    categoryIds: ['breakfast-snacks', 'street-food-chaat'],
  },
  {
    id: 'north-tandoor',
    chipLabel: 'North & Tandoor',
    chapterTitle: 'Mitti Tandoor & Royal Curries',
    hindi: 'उत्तर व तंदूर',
    regionNote: 'Old Delhi · Awadh · Kashmir · Punjab',
    quote:
      '450°C charcoal-blistered skewers, velvet Murgh Makhani, 24-hour Dal Makhani, and saffron Rogan Josh.',
    image: assetUrl('/images/cat-north-indian.webp'),
    categoryIds: ['north-indian', 'tandoori-dishes', 'paneer-specialties'],
  },
  {
    id: 'south-coastal',
    chipLabel: 'South & Seafood',
    chapterTitle: 'Banana Leaf Tiffins & Coastal Catch',
    hindi: 'दक्षिण व तटीय रसोई',
    regionNote: 'Kerala · Goa · Tamil Nadu · Bengal',
    quote:
      'Lacy Ghee Roast Dosa, Chettinad stone-flower curries, smoked Karimeen, Goan Xitt Kodi, and Shorshe Ilish.',
    image: assetUrl('/images/cat-seafood.webp'),
    categoryIds: ['south-indian', 'seafood-specialties'],
  },
  {
    id: 'biryani-mains',
    chipLabel: 'Biryani & Mains',
    chapterTitle: 'Parda Dum Biryani & Regional Mains',
    hindi: 'बिरयानी व प्रांतीय व्यंजन',
    regionNote: 'Hyderabad · Rajasthan · Maharashtra · Bengal',
    quote:
      'Dough-sealed Hyderabadi Dum Biryani, Jodhpuri Laal Maas, winter Surti Undhiyu, and Kosha Mangsho.',
    image: assetUrl('/images/cat-biryani.webp'),
    categoryIds: ['biryani-and-pulao', 'veg-main-course', 'non-veg-main-course', 'dal-and-curry'],
  },
  {
    id: 'sweets-chai',
    chipLabel: 'Sweets & Chai',
    chapterTitle: 'Halwai Mithai, Kulhad Chai & Festivals',
    hindi: 'मिष्ठान्न व चाय',
    regionNote: 'Pan-India Celebrations',
    quote:
      'Pistachio Gulab Jamun, Kesar Rasmalai, steamed Ukadiche Modak, Malai Ghevar, and Kulhad Chai.',
    image: assetUrl('/images/cat-sweets.webp'),
    categoryIds: ['sweets-desserts', 'beverages-chai-mocktails', 'regional-festival-specials'],
  },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export const RasoiMenuBook: React.FC<{ scrollDriven?: boolean }> = ({
  scrollDriven = true,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bookFrameRef = useRef<HTMLDivElement>(null);
  const leftWellRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeSpread, setActiveSpread] = useState(scrollDriven ? 0 : 1);
  const targetPRef = useRef(scrollDriven ? 0 : 1);
  const currentPRef = useRef(scrollDriven ? 0 : 1);
  const metricsRef = useRef({ top: 0, span: 1, isDesktop: true });

  const { addToCart, setSelectedDish, setOrderDrawerOpen } = useRestaurant();
  const totalLeaves = GRANTH_SPREADS.length - 1; // 5 turnable leaves -> 6 spreads (0..5)

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      metricsRef.current = {
        top: rect.top + scrollY,
        span: Math.max(1, section.offsetHeight - vh),
        isDesktop: window.innerWidth >= 768,
      };
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    ro.observe(document.body);
    window.addEventListener('resize', measure);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(section);

    let rafId = 0;
    let lastDrawnP = -999;

    const applyBookState = (p: number) => {
      const nearest = clamp(Math.round(p), 0, totalLeaves);
      setActiveSpread((prev) => (prev !== nearest ? nearest : prev));

      const { isDesktop } = metricsRef.current;

      // Smoothly center closed cover vs open spread in exact sync with Cover Leaf 0 swing
      const coverT = easeInOutCubic(clamp((p - 0.08) / 0.84, 0, 1));
      if (bookFrameRef.current) {
        if (isDesktop) {
          const halfW = Math.round(bookFrameRef.current.offsetWidth * 0.25);
          const shiftPx = Math.round(-(1 - coverT) * halfW);
          bookFrameRef.current.style.transform = `translate3d(${shiftPx}px, 0, 0)`;
          if (leftWellRef.current) {
            // Keep left deck hidden until Cover passes -90deg so no grey well shows prematurely
            leftWellRef.current.style.opacity = coverT >= 0.48 ? '1' : '0';
          }
        } else {
          bookFrameRef.current.style.transform = 'none';
          if (leftWellRef.current) {
            leftWellRef.current.style.opacity = '1';
          }
        }
      }

      // Update each double-sided leaf
      for (let i = 0; i < totalLeaves; i++) {
        const leaf = leafRefs.current[i];
        if (!leaf) continue;

        const rawT = clamp((p - i - 0.08) / 0.84, 0, 1);
        const t = easeInOutCubic(rawT);

        const isFlatRight = t <= 0.001;
        const isFlatLeft = t >= 0.999;

        // Only top page of each flat pile renders; turning page renders with 3D lift
        const topRightIdx = Math.floor(p + 0.08);
        const topLeftIdx = Math.ceil(p - 0.92);

        if (isFlatRight) {
          leaf.style.display = i === topRightIdx || i === topRightIdx + 1 ? 'block' : 'none';
          leaf.style.zIndex = String(totalLeaves - i);
          // Zero 3D depth on resting flat pages keeps menu typography razor-sharp
          leaf.style.transform = 'translate3d(0, 0, 0) rotateY(0deg)';
          if (shadowRefs.current[i]) shadowRefs.current[i]!.style.opacity = '0';
        } else if (isFlatLeft) {
          leaf.style.display = i === topLeftIdx || i === topLeftIdx - 1 ? 'block' : 'none';
          leaf.style.zIndex = String(i + 1);
          leaf.style.transform = 'translate3d(0, 0, 0) rotateY(-180deg)';
          if (shadowRefs.current[i]) shadowRefs.current[i]!.style.opacity = '0';
        } else {
          leaf.style.display = 'block';
          leaf.style.zIndex = String(totalLeaves + 10);
          const lift = Math.sin(Math.PI * t);
          const angle = -180 * t;
          const tz = (lift * 24).toFixed(1);
          const skewY = (Math.sin(Math.PI * t) * (t < 0.5 ? -1.4 : 1.4)).toFixed(2);
          leaf.style.transform = `translate3d(0, 0, ${tz}px) rotateY(${angle.toFixed(2)}deg) skewY(${skewY}deg)`;
          if (shadowRefs.current[i]) {
            shadowRefs.current[i]!.style.opacity = (lift * 0.24).toFixed(3);
          }
        }
      }
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return;

      if (scrollDriven && metricsRef.current.isDesktop) {
        const { top, span } = metricsRef.current;
        const progress = clamp((window.scrollY - top) / span, 0, 1);
        targetPRef.current = progress * totalLeaves;
      }

      const lerpFactor = reduceMotion ? 1 : scrollDriven && metricsRef.current.isDesktop ? 0.11 : 0.16;
      const nextP =
        currentPRef.current + (targetPRef.current - currentPRef.current) * lerpFactor;

      if (Math.abs(nextP - currentPRef.current) < 0.0004 && Math.abs(lastDrawnP - nextP) < 0.0004) {
        return;
      }

      currentPRef.current =
        Math.abs(targetPRef.current - nextP) < 0.0005 ? targetPRef.current : nextP;
      lastDrawnP = currentPRef.current;
      applyBookState(currentPRef.current);
    };

    applyBookState(currentPRef.current);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [scrollDriven, totalLeaves]);

  const goToSpread = (targetIdx: number) => {
    const clamped = clamp(targetIdx, 0, totalLeaves);
    if (scrollDriven && metricsRef.current.isDesktop) {
      const section = sectionRef.current;
      const top = section
        ? section.getBoundingClientRect().top + window.scrollY
        : metricsRef.current.top;
      const span = section
        ? Math.max(1, section.offsetHeight - window.innerHeight)
        : metricsRef.current.span;
      metricsRef.current = { top, span, isDesktop: true };
      const scrollTarget = top + (clamped / totalLeaves) * span;
      window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
    } else {
      targetPRef.current = clamped;
      setActiveSpread(clamped);
    }
  };

  const dishesForSpread = (spread: BookSpread) =>
    ALL_DISHES.filter((d) => spread.categoryIds.includes(d.category)).slice(0, 5);

  return (
    <section
      ref={sectionRef}
      style={{
        height: scrollDriven ? undefined : 'auto',
      }}
      className={`bg-sandstone bg-jaali-light ${
        scrollDriven ? 'py-12 md:py-0 md:h-[320vh]' : 'py-12'
      }`}
    >
      <div
        className={`${
          scrollDriven
            ? 'md:sticky md:top-16 md:flex md:min-h-[calc(100vh-4rem)] md:items-center'
            : ''
        } w-full py-6`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-terracotta">
                <BookOpen className="h-4 w-4" />
                <span>
                  {scrollDriven
                    ? 'Scroll-Driven 3D Page-Turning Menu Granth'
                    : 'Interactive 3D Page-Turning Menu Granth'}
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-3xl text-ink sm:text-4xl">
                Open the Ānganam Rasoi Granth
              </h2>
            </div>
            <Link
              to="/menu"
              className="text-xs font-semibold text-terracotta hover:underline sm:text-sm"
            >
              Browse Full 144-Dish Searchable Index →
            </Link>
          </div>

          {/* Desktop 3D Double-Sided Book Stage */}
          <div className="mt-6 hidden md:flex md:flex-col md:items-center">
            <div
              className="relative w-full max-w-5xl"
              style={{ perspective: '2200px' }}
            >
              <div
                ref={bookFrameRef}
                className="relative mx-auto h-[480px] w-full"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Left Base Well (hidden until cover crosses -90deg onto left spine) */}
                <div
                  ref={leftWellRef}
                  className="absolute inset-y-0 left-0 w-1/2 rounded-l-3xl border-[6px] border-r-0 border-[#3C2A1E] bg-[#221710] shadow-xl"
                >
                  <div className="flex h-full flex-col items-center justify-center p-8 text-center text-ivory-muted/60">
                    <span className="font-serif text-xl text-brass">आंगनम् · Rasoi Granth</span>
                    <span className="mt-2 font-mono text-[11px]">
                      Scroll or select any chapter chip below to turn pages
                    </span>
                  </div>
                </div>

                {/* Right Base Backboard */}
                <div className="absolute inset-y-0 right-0 w-1/2 rounded-r-3xl border-[6px] border-l-0 border-[#3C2A1E] bg-khadi shadow-[0_24px_60px_rgba(19,27,36,0.22)]">
                  {/* Final Spread Right Ledger (shown once leaf 4 turns) */}
                  <div className="flex h-full flex-col justify-between p-7">
                    <SpreadRightLedger
                      spread={GRANTH_SPREADS[totalLeaves]}
                      dishes={dishesForSpread(GRANTH_SPREADS[totalLeaves])}
                      onInspect={setSelectedDish}
                      onAdd={(d) => {
                        addToCart(d, 1);
                        setOrderDrawerOpen(true);
                      }}
                    />
                  </div>
                </div>

                {/* Double-Sided Turnable 3D Leaves (i = 0..4) */}
                {Array.from({ length: totalLeaves }, (_, i) => {
                  const frontSpread = GRANTH_SPREADS[i];
                  const backSpread = GRANTH_SPREADS[i + 1];
                  const isCover = i === 0;

                  return (
                    <div
                      key={frontSpread.id}
                      ref={(el) => {
                        leafRefs.current[i] = el;
                      }}
                      style={{
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                      }}
                      className="absolute inset-y-0 right-0 w-1/2"
                    >
                      {/* FRONT FACE (right side before turning) */}
                      <div
                        style={{ backfaceVisibility: 'hidden' }}
                        className={`absolute inset-0 overflow-hidden rounded-r-3xl border-[6px] border-l-0 border-[#3C2A1E] ${
                          isCover ? 'bg-indigo text-sandstone' : 'bg-khadi text-ink'
                        }`}
                      >
                        {isCover ? (
                          <div className="flex h-full flex-col items-center justify-center p-8 text-center bg-jaali-dark">
                            <div className="flex h-16 w-16 items-center justify-center rounded-t-full rounded-b-lg border-2 border-brass bg-rosewood font-serif text-3xl text-brass shadow-lg">
                              आं
                            </div>
                            <h3 className="mt-5 font-display text-4xl text-sandstone">ĀNGANAM</h3>
                            <div className="mt-1 font-serif text-lg text-brass">रसोई ग्रंथ</div>
                            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ivory-muted">
                              {frontSpread.quote}
                            </p>
                            <button
                              type="button"
                              onClick={() => goToSpread(1)}
                              className="mt-7 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-khadi shadow transition hover:bg-terracotta/90"
                            >
                              Open the Granth →
                            </button>
                          </div>
                        ) : (
                          <div className="flex h-full flex-col justify-between p-7">
                            <SpreadRightLedger
                              spread={frontSpread}
                              dishes={dishesForSpread(frontSpread)}
                              onInspect={setSelectedDish}
                              onAdd={(d) => {
                                addToCart(d, 1);
                                setOrderDrawerOpen(true);
                              }}
                            />
                          </div>
                        )}

                        {/* Paper fold shadow */}
                        <div
                          ref={(el) => {
                            shadowRefs.current[i] = el;
                          }}
                          className="pointer-events-none absolute inset-0 bg-black opacity-0"
                        />
                      </div>

                      {/* BACK FACE (left side after turning — rotated 180deg in local leaf space) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 overflow-hidden rounded-l-3xl border-[6px] border-r-0 border-[#3C2A1E] bg-indigo p-7 text-sandstone"
                      >
                        <div className="flex h-full flex-col justify-between">
                          <div>
                            <div className="overflow-hidden rounded-2xl border border-brass/35 shadow-lg">
                              <img
                                src={backSpread.image}
                                alt={backSpread.chapterTitle}
                                className="h-48 w-full object-cover"
                              />
                            </div>
                            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-brass">
                              <span>{backSpread.regionNote}</span>
                              <span>Spread 0{i + 1} / 05</span>
                            </div>
                            <h3 className="mt-1.5 font-display text-2xl text-sandstone">
                              {backSpread.chapterTitle}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-ivory-muted">
                              {backSpread.quote}
                            </p>
                          </div>
                          <div className="flex items-center justify-between border-t border-brass/20 pt-3 font-mono text-[10px] text-ivory-muted/75">
                            <span>{backSpread.hindi}</span>
                            <span>Tap any dish → to customize</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Single-Page Crisp Reader (No tall whitespace on phones) */}
          <div className="mt-6 md:hidden">
            {(() => {
              const current = GRANTH_SPREADS[activeSpread];
              return (
                <div className="overflow-hidden rounded-3xl border-4 border-[#3C2A1E] bg-khadi shadow-xl">
                  <div className="bg-indigo p-5 text-sandstone">
                    <img
                      src={current.image}
                      alt={current.chapterTitle}
                      className="h-44 w-full rounded-2xl object-cover border border-brass/30"
                    />
                    <div className="mt-3 font-mono text-[11px] text-brass">{current.regionNote}</div>
                    <h3 className="mt-1 font-display text-2xl text-sandstone">
                      {current.chapterTitle}
                    </h3>
                  </div>
                  <div className="p-5">
                    <SpreadRightLedger
                      spread={current}
                      dishes={dishesForSpread(current)}
                      onInspect={setSelectedDish}
                      onAdd={(d) => {
                        addToCart(d, 1);
                        setOrderDrawerOpen(true);
                      }}
                    />
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Chapter Jump Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={activeSpread === 0}
              onClick={() => goToSpread(activeSpread - 1)}
              aria-label="Turn previous page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brass/40 bg-khadi text-ink disabled:opacity-40 hover:border-terracotta hover:text-terracotta"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap justify-center gap-1.5 rounded-full border border-brass/30 bg-khadi p-1">
              {GRANTH_SPREADS.map((spread, idx) => (
                <button
                  key={spread.id}
                  type="button"
                  onClick={() => goToSpread(idx)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    activeSpread === idx
                      ? 'bg-terracotta text-khadi font-semibold shadow-xs'
                      : 'text-ink hover:bg-brass/15'
                  }`}
                >
                  {spread.chipLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={activeSpread === totalLeaves}
              onClick={() => goToSpread(activeSpread + 1)}
              aria-label="Turn next page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brass/40 bg-khadi text-ink disabled:opacity-40 hover:border-terracotta hover:text-terracotta"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const SpreadRightLedger: React.FC<{
  spread: BookSpread;
  dishes: typeof ALL_DISHES;
  onInspect: (d: (typeof ALL_DISHES)[number]) => void;
  onAdd: (d: (typeof ALL_DISHES)[number]) => void;
}> = ({ spread, dishes, onInspect, onAdd }) => (
  <>
    <div>
      <div className="flex items-baseline justify-between border-b border-brass/30 pb-2.5">
        <div>
          <span className="font-serif text-sm text-terracotta">{spread.hindi}</span>
          <h4 className="font-serif text-xl font-bold text-ink">{spread.chipLabel} Ledger</h4>
        </div>
        <span className="font-mono text-[10px] uppercase text-muted-ink">Sample ₹ Prices</span>
      </div>

      <div className="mt-3 divide-y divide-dashed divide-brass/30">
        {dishes.map((dish) => (
          <div key={dish.id} className="flex items-start justify-between gap-3 py-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <DietaryMark type={dish.dietary} />
                <button
                  type="button"
                  onClick={() => onInspect(dish)}
                  className="truncate text-left font-serif text-sm font-bold text-ink hover:text-terracotta"
                >
                  {dish.name}
                </button>
              </div>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-ink">
                {dish.region} · {dish.cookingVessel}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="font-mono text-xs font-bold text-terracotta tabular-nums">
                {formatSampleInr(dish.samplePrice)}
              </span>
              <button
                type="button"
                onClick={() => onAdd(dish)}
                aria-label={`Add ${dish.name}`}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo text-sandstone hover:bg-terracotta"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-3 flex items-center justify-between border-t border-brass/25 pt-2.5 text-[11px] text-muted-ink">
      <span className="font-mono">{spread.regionNote}</span>
      <Link
        to={`/menu?category=${spread.categoryIds[0]}`}
        className="font-semibold text-terracotta hover:underline"
      >
        Full Chapter →
      </Link>
    </div>
  </>
);
