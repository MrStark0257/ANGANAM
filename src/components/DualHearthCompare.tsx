import React, { useEffect, useRef, useState } from 'react';
import { Flame, MoveHorizontal, Sparkles } from 'lucide-react';
import { assetUrl } from '../lib/utils';
import { CanvasEmbers } from './CanvasEmbers';

export const DualHearthCompare: React.FC = () => {
  const [splitPct, setSplitPct] = useState(50);
  const [touched, setTouched] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  // Gently auto-sweep until user touches or drags the wipe handle (per reference PROMPTS.md §8)
  useEffect(() => {
    if (touched) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let visible = false;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.15 }
    );
    if (containerRef.current) io.observe(containerRef.current);

    let rafId = 0;
    let phase = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return;
      phase += 0.018;
      setSplitPct(50 + Math.sin(phase) * 16);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [touched]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-indigo py-16 text-sandstone bg-jaali-dark"
    >
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <CanvasEmbers count={18} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl text-sandstone sm:text-4xl">
              Two Kitchen Fires: Sealed Clay Dum &amp; Banana-Leaf Steam
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ivory-muted sm:text-base">
              Drag the brass divider to compare our charcoal-sealed copper handis against our
              aromatic brass banana-leaf steamers—each vessel preserving authentic regional heat.
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs text-brass">
            <span>95°C Sealed Dum</span>
            <span>·</span>
            <span>450°C Clay Tandoor</span>
          </div>
        </div>

        {/* Interactive Split Frame */}
        <div className="relative mt-8 aspect-[16/9] max-h-[500px] w-full overflow-hidden rounded-3xl border border-brass/35 bg-rosewood shadow-2xl select-none">
          <img
            src={assetUrl('/images/hearth-steam.webp')}
            alt="Traditional Indian brass steamer holding banana-leaf wrapped fish and steamed ukadiche modaks"
            className="h-full w-full object-cover"
          />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src={assetUrl('/images/hearth-dum.webp')}
              alt="Hammered copper and terracotta clay handis sealed with dough parda over glowing charcoal embers"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-brass/35 bg-indigo/85 px-3.5 py-2 backdrop-blur-xs">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-brass">
              <Flame className="h-3.5 w-3.5 text-terracotta" />
              <span>Parda Dum Handi</span>
            </div>
            <p className="mt-0.5 text-xs text-ivory-muted">
              Dough-sealed copper pots for Hyderabadi Biryani &amp; Nalli Nihari
            </p>
          </div>

          <div className="pointer-events-none absolute right-4 bottom-4 rounded-2xl border border-brass/35 bg-indigo/85 px-3.5 py-2 text-right backdrop-blur-xs">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Leaf &amp; Brass Steamer</span>
            </div>
            <p className="mt-0.5 text-xs text-ivory-muted">
              Smoked Bhetki Paturi, Karimeen &amp; hand-pleated Ukadiche Modak
            </p>
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-brass shadow-[0_0_12px_rgba(200,138,43,0.9)]"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brass bg-indigo text-brass shadow-xl">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          <input
            type="range"
            min={10}
            max={90}
            value={Math.round(splitPct)}
            onPointerDown={() => setTouched(true)}
            onChange={(e) => {
              setTouched(true);
              setSplitPct(Number(e.target.value));
            }}
            aria-label="Compare Sealed Dum Handi vs Brass Banana-Leaf Steamer"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </section>
  );
};
