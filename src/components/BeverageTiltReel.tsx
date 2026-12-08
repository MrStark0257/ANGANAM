import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react';
import { ALL_DISHES } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { formatSampleInr } from '../lib/utils';
import type { DishItem } from '../types/menu';
import { JellyRibbon } from './JellyRibbon';

const TYPING_WORDS = ['BREWED', 'CHURNED', 'INFUSED'];

const TiltBeverageCard: React.FC<{
  dish: DishItem;
  index: number;
}> = ({ dish, index }) => {
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });
  const { addToCart, setSelectedDish, setOrderDrawerOpen } = useRestaurant();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHoverTilt({ rx: -y * 14, ry: x * 14 });
  };

  return (
    <div style={{ perspective: '900px' }} className="w-[260px] shrink-0 snap-start sm:w-[290px]">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${hoverTilt.rx}deg) rotateY(${hoverTilt.ry}deg)`,
          transition:
            hoverTilt.rx === 0 && hoverTilt.ry === 0
              ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 90ms linear',
          transformStyle: 'preserve-3d',
        }}
        className="group relative flex h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-brass/35 bg-indigo text-sandstone shadow-xl"
      >
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-indigo/75 via-indigo/30 to-indigo/95" />

        <div
          className="relative z-10 flex items-center justify-between p-4"
          style={{ transform: 'translateZ(24px)' }}
        >
          <span className="rounded-lg bg-indigo/75 px-2 py-0.5 font-display text-2xl text-brass backdrop-blur-xs">
            0{index + 1}
          </span>
          <span className="rounded-full border border-brass/50 bg-indigo/85 px-2.5 py-0.5 font-mono text-[10px] text-sandstone">
            {dish.region}
          </span>
        </div>

        <div className="relative z-10 p-5" style={{ transform: 'translateZ(28px)' }}>
          {dish.regionalName && (
            <div className="font-serif text-xs text-brass">{dish.regionalName}</div>
          )}
          <button
            type="button"
            onClick={() => setSelectedDish(dish)}
            className="mt-0.5 text-left"
          >
            <h3 className="font-serif text-xl font-bold leading-snug text-sandstone group-hover:text-brass">
              {dish.name}
            </h3>
          </button>
          <p className="mt-1.5 line-clamp-2 text-xs text-ivory-muted">{dish.description}</p>

          <div className="mt-4 flex items-center justify-between border-t border-brass/25 pt-3">
            <div>
              <span className="font-mono text-base font-bold text-brass tabular-nums">
                {formatSampleInr(dish.samplePrice)}
              </span>
              <span className="ml-1.5 font-mono text-[9px] uppercase text-ivory-muted/80">
                Sample
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                addToCart(dish, 1);
                setOrderDrawerOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-terracotta px-3.5 py-1.5 text-xs font-semibold text-khadi shadow transition hover:bg-terracotta/90"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const BeverageTiltReel: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const [activeNum, setActiveNum] = useState(1);
  const [progressPct, setProgressPct] = useState(12);
  const [typedWord, setTypedWord] = useState(TYPING_WORDS[0]);

  const drinks = ALL_DISHES.filter((d) => d.category === 'beverages-chai-mocktails');

  // Kinetic typing word cycle with smooth pause on each complete word
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let wordIdx = 0;
    let charIdx = TYPING_WORDS[0].length;
    let deleting = true;
    let holdTicks = 12;

    const id = window.setInterval(() => {
      if (holdTicks > 0) {
        holdTicks--;
        return;
      }
      const target = TYPING_WORDS[wordIdx];
      if (!deleting) {
        charIdx++;
        setTypedWord(target.slice(0, charIdx));
        if (charIdx >= target.length) {
          deleting = true;
          holdTicks = 14;
        }
      } else {
        charIdx--;
        setTypedWord(target.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % TYPING_WORDS.length;
        }
      }
    }, 95);

    return () => window.clearInterval(id);
  }, []);

  // Pinned vertical scroll -> horizontal velocity-tilted track on Desktop
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackWrapperRef.current;
    if (!section || !track) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let metrics = { top: 0, span: 1, maxX: 0, isDesktop: true };
    let currX = 0;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const parentWidth = track.parentElement?.clientWidth ?? window.innerWidth;
      metrics = {
        top: rect.top + window.scrollY,
        span: Math.max(1, section.offsetHeight - window.innerHeight),
        maxX: Math.max(0, track.scrollWidth - parentWidth + 48),
        isDesktop: window.innerWidth >= 1024,
      };
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    ro.observe(track);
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
    let lastShownPct = -1;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible || !metrics.isDesktop) return;

      const p = Math.max(0, Math.min(1, (window.scrollY - metrics.top) / metrics.span));
      const targetX = -p * metrics.maxX;
      const lerp = reduceMotion ? 1 : 0.1;
      const nextX = currX + (targetX - currX) * lerp;

      if (Math.abs(nextX - currX) < 0.05 && Math.abs(targetX - nextX) < 0.05) {
        return;
      }

      const velocity = targetX - nextX;
      const tiltDeg = reduceMotion ? 0 : Math.max(-4.5, Math.min(4.5, velocity * 0.025));
      currX = nextX;

      track.style.transform = `translate3d(${currX.toFixed(1)}px, 0, 0) skewX(${(tiltDeg * 0.65).toFixed(2)}deg)`;

      const pct = Math.max(12, Math.round(p * 100));
      if (pct !== lastShownPct) {
        lastShownPct = pct;
        setProgressPct(pct);
        setActiveNum(Math.min(drinks.length, Math.max(1, Math.round(p * (drinks.length - 1)) + 1)));
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [drinks.length]);

  const scrollMobileTrack = (dir: -1 | 1) => {
    mobileScrollRef.current?.scrollBy({ left: dir * 290, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-khadi border-y border-brass/25 lg:h-[240vh]"
    >
      {/* Interactive SVG Jelly Ribbon pinned with section */}
      <JellyRibbon />

      <div className="py-12 lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-terracotta">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Kulhad Chai · Brass Filter Kaapi · Botanical Sharbats</span>
              </div>
              <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl lg:text-5xl">
                <span className="text-terracotta">{typedWord}</span> &amp; Chilled Coolers
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-28 overflow-hidden rounded-full bg-sandstone">
                  <div
                    className="h-full rounded-full bg-terracotta transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="font-mono text-xs font-semibold text-muted-ink tabular-nums">
                  0{activeNum} / 0{drinks.length}
                </span>
              </div>
              <div className="flex gap-1.5 lg:hidden">
                <button
                  type="button"
                  onClick={() => scrollMobileTrack(-1)}
                  aria-label="Scroll beverages left"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brass/40 bg-sandstone text-ink"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMobileTrack(1)}
                  aria-label="Scroll beverages right"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brass/40 bg-sandstone text-ink"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Scroll-Driven Horizontal Track */}
        <div className="mt-8 hidden overflow-hidden lg:block">
          <div className="mx-auto max-w-7xl px-8">
            <div
              ref={trackWrapperRef}
              className="flex gap-6 will-change-transform"
            >
              {drinks.map((drink, i) => (
                <TiltBeverageCard key={drink.id} dish={drink} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Touch Horizontal Strip */}
        <div
          ref={mobileScrollRef}
          className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:hidden"
        >
          {drinks.map((drink, i) => (
            <TiltBeverageCard key={drink.id} dish={drink} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
