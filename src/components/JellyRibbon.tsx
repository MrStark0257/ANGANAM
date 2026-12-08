import React, { useEffect, useId, useRef } from 'react';

interface JellyRibbonProps {
  text?: string;
  bgClass?: string;
}

export const JellyRibbon: React.FC<JellyRibbonProps> = ({
  text = 'KULHAD MASALA CHAI ◆ KASHMIRI SAFFRON KAHWA ◆ PATIALA MANGO LASSI ◆ KONKAN KOKUM SOLKADHI ◆ BANARASI THANDAI ◆ FILTER KAAPI ◆ GONDHORAJ FIZZ ◆ ',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const pathId = useId();

  useEffect(() => {
    const container = containerRef.current;
    const pathEl = pathRef.current;
    const tpEl = textPathRef.current;
    if (!container || !pathEl || !tpEl) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const POINT_COUNT = 16;
    const BASE_Y = 38;

    let width = 1440;
    const points = Array.from({ length: POINT_COUNT }, (_, i) => ({
      x: (i / (POINT_COUNT - 1)) * width,
      y: BASE_Y,
      vy: 0,
    }));

    const pointer = { x: -9999, y: -9999, active: false };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, rect.width);
      for (let i = 0; i < POINT_COUNT; i++) {
        points[i].x = (i / (POINT_COUNT - 1)) * width;
      }
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let time = 0;
    let offsetPct = 0;

    const buildSplineD = (): string => {
      let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
      for (let i = 0; i < POINT_COUNT - 1; i++) {
        const curr = points[i];
        const next = points[i + 1];
        const mx = ((curr.x + next.x) / 2).toFixed(1);
        const my = ((curr.y + next.y) / 2).toFixed(1);
        d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}, ${mx} ${my}`;
      }
      const last = points[POINT_COUNT - 1];
      d += ` T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
      return d;
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return;

      time += 0.032;

      for (let i = 0; i < POINT_COUNT; i++) {
        const pt = points[i];
        const sineTarget = reduceMotion
          ? BASE_Y
          : BASE_Y + Math.sin(time + i * 0.55) * 6.5;

        let targetY = sineTarget;
        if (pointer.active && !reduceMotion) {
          const dx = pt.x - pointer.x;
          const dy = BASE_Y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            const influence = 1 - dist / 140;
            // Pull wave away/along cursor cleanly like an elastic silk ribbon
            targetY += (pointer.y > BASE_Y ? -1 : 1) * influence * 20;
          }
        }

        const force = (targetY - pt.y) * 0.14;
        pt.vy = (pt.vy + force) * 0.78;
        pt.y += pt.vy;
      }

      pathEl.setAttribute('d', buildSplineD());

      if (!reduceMotion) {
        offsetPct = (offsetPct + 0.045) % 50;
        tpEl.setAttribute('startOffset', `-${offsetPct.toFixed(2)}%`);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const repeatedText = `${text}${text}${text}`;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-indigo py-1 select-none border-y border-brass/35"
      aria-label="Interactive beverage ribbon"
    >
      <svg className="block h-[76px] w-full overflow-visible" preserveAspectRatio="none">
        <defs>
          <path id={pathId} ref={pathRef} d="M 0 38 Q 720 38, 1440 38" fill="none" />
        </defs>
        <text
          fill="#C88A2B"
          className="font-mono text-[12px] font-semibold tracking-[0.22em] uppercase"
          dominantBaseline="middle"
        >
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset="0%">
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
};
