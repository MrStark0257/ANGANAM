import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export const CanvasEmbers: React.FC<{ count?: number; className?: string }> = ({
  count = 26,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-render one offscreen glow sprite once (never run ctx.filter/shadowBlur inside rAF)
    const sprite = document.createElement('canvas');
    sprite.width = 48;
    sprite.height = 48;
    const sctx = sprite.getContext('2d');
    if (sctx) {
      const grad = sctx.createRadialGradient(24, 24, 1, 24, 24, 24);
      grad.addColorStop(0, 'rgba(255, 224, 150, 0.95)');
      grad.addColorStop(0.3, 'rgba(200, 138, 43, 0.55)');
      grad.addColorStop(0.65, 'rgba(184, 66, 38, 0.22)');
      grad.addColorStop(1, 'rgba(184, 66, 38, 0)');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 48, 48);
    }

    let width = 0;
    let height = 0;
    let dpr = 1;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0004,
      vy: -(0.0006 + Math.random() * 0.0011),
      size: 10 + (i % 4) * 5,
      alpha: 0.28 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    let rafId = 0;
    let time = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible || width === 0 || height === 0) return;

      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(time + p.phase) * 0.00025;
        p.y += p.vy;
        if (p.y < -0.08) {
          p.y = 1.06;
          p.x = Math.random();
        }
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        const px = p.x * width - p.size / 2;
        const py = p.y * height - p.size / 2;
        ctx.globalAlpha = p.alpha * (0.7 + 0.3 * Math.sin(time * 1.4 + p.phase));
        ctx.drawImage(sprite, px, py, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
};
