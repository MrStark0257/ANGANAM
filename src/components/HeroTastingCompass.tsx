import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Eye, Plus, Utensils } from 'lucide-react';
import { HERO_SPOTLIGHT_DISHES } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { formatSampleInr } from '../lib/utils';
import { CanvasEmbers } from './CanvasEmbers';
import { DietaryMark, SpiceMeter } from './DietaryMark';
import { IndianSpiceArtwork } from './IndianSpiceSprites';
import { ProgressiveImage } from './ProgressiveImage';

const SPICE_ORBIT_ANGLES = [-160, -118, -72, -26, 22, 158, 198, -20];

export const HeroTastingCompass: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [inspectIngredients, setInspectIngredients] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startAngle: 0,
    startRotation: 0,
    moved: false,
  });

  const { addToCart, setSelectedDish, setOrderDrawerOpen } = useRestaurant();

  const total = HERO_SPOTLIGHT_DISHES.length;
  const stepAngle = 360 / total;
  const activeDish = HERO_SPOTLIGHT_DISHES[activeIndex];

  const selectIndex = (idx: number) => {
    setInspectIngredients(false);
    // Shortest angular delta rotation so table never spins backwards 315deg
    const currentWrapped = ((activeIndex % total) + total) % total;
    let deltaIdx = idx - currentWrapped;
    if (deltaIdx > total / 2) deltaIdx -= total;
    if (deltaIdx < -total / 2) deltaIdx += total;
    setRotationDeg((prev) => prev - deltaIdx * stepAngle);
    setActiveIndex(idx);
  };

  const getPointerAngleDeg = (clientX: number, clientY: number): number => {
    const el = ringRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow direct button clicks on dishes without swallowing clicks unless dragged > 4deg
    dragState.current = {
      active: true,
      startAngle: getPointerAngleDeg(e.clientX, e.clientY),
      startRotation: rotationDeg,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const currAngle = getPointerAngleDeg(e.clientX, e.clientY);
    let delta = currAngle - dragState.current.startAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    if (Math.abs(delta) > 4) {
      dragState.current.moved = true;
      setIsDragging(true);
      setInspectIngredients(false);
    }

    if (dragState.current.moved) {
      setRotationDeg(dragState.current.startRotation + delta);
    }
  };

  const handlePointerUp = () => {
    if (!dragState.current.active) return;
    const wasMoved = dragState.current.moved;
    dragState.current.active = false;
    setIsDragging(false);

    if (wasMoved) {
      // Snap to nearest 45-degree dish notch cleanly
      const snappedSteps = Math.round(rotationDeg / stepAngle);
      const snappedDeg = snappedSteps * stepAngle;
      const wrappedIndex = (((-snappedSteps) % total) + total) % total;
      setRotationDeg(snappedDeg);
      setActiveIndex(wrappedIndex);
    }
  };

  return (
    <section className="relative overflow-hidden bg-indigo text-sandstone bg-jaali-dark">
      {/* Offscreen pre-blurred canvas diya/hearth embers */}
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <CanvasEmbers count={24} />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-16">
        {/* Left Editorial Stage */}
        <div className="relative z-10 min-w-0 lg:col-span-6">
          <h1 className="font-display text-4xl leading-[1.03] tracking-tight text-sandstone sm:text-5xl lg:text-6xl">
            India’s Regional Kitchens, Around One Courtyard
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory-muted sm:text-lg">
            From clay-pot Hyderabadi dum and Kashmiri wazwan to Kansa brass Gujarati thalis,
            coastal Kerala curries, and crisp courtyard chaat—crafted fresh across 18 culinary
            chapters.
          </p>

          {/* Active Dish Monograph Card */}
          <div className="mt-7 rounded-3xl border border-brass/30 bg-rosewood/90 p-5 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <DietaryMark type={activeDish.dietary} showLabel darkSurface />
                    <span className="rounded-full border border-brass/35 bg-indigo px-2.5 py-0.5 font-mono text-[11px] text-brass">
                      {activeDish.region}
                    </span>
                  </div>
                  <SpiceMeter level={activeDish.spiceLevel} compact darkSurface />
                </div>

                <h2 className="mt-3 font-serif text-2xl font-bold text-sandstone sm:text-3xl">
                  {activeDish.name}
                </h2>

                <p className="mt-1.5 text-sm leading-relaxed text-ivory-muted">
                  {activeDish.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-brass/20 pt-3.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-bold text-brass tabular-nums">
                      {formatSampleInr(activeDish.samplePrice)}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ivory-muted/75">
                      Sample Price
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDish(activeDish)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-brass/40 px-3.5 py-2 text-xs font-medium text-sandstone transition hover:bg-brass/15"
                    >
                      <Eye className="h-3.5 w-3.5 text-brass" />
                      <span>Dish Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(activeDish, 1);
                        setOrderDrawerOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-khadi transition hover:bg-terracotta/90"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add to Tray</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Primary Navigation Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-semibold text-indigo shadow-md transition hover:bg-brass/90"
            >
              <span>Explore Full 18-Chapter Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/reserve"
              className="inline-flex items-center gap-2 rounded-full border border-sandstone/30 bg-transparent px-6 py-3 text-sm font-semibold text-sandstone transition hover:border-brass hover:bg-rosewood"
            >
              <span>Book Seat in 3D View</span>
            </Link>
          </div>
        </div>

        {/* Right Stage: Pointer-Draggable Rotating Brass Tasting Compass & Flying Spices */}
        <div className="relative flex min-w-0 flex-col items-center justify-center lg:col-span-6">
          <div
            ref={ringRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            style={{ perspective: '1200px', touchAction: 'pan-y' }}
            className={`relative flex h-[300px] w-[300px] items-center justify-center select-none sm:h-[460px] sm:w-[460px] ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Outer Jharokha Architectural Ring */}
            <div className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-brass/30" />
            <div className="pointer-events-none absolute inset-8 rounded-full border border-brass/25 bg-rosewood/50 shadow-2xl" />

            {/* Rotating Orbiting Dish Nodes */}
            <motion.div
              animate={{
                rotate: rotationDeg,
                opacity: inspectIngredients ? 0.22 : 1,
                scale: inspectIngredients ? 0.94 : 1,
              }}
              transition={
                isDragging
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 120, damping: 20 }
              }
              className="absolute inset-0"
            >
              {HERO_SPOTLIGHT_DISHES.map((dish, idx) => {
                const angleRad = ((idx * stepAngle - 90) * Math.PI) / 180;
                const radiusPct = 40;
                const leftPct = 50 + radiusPct * Math.cos(angleRad);
                const topPct = 50 + radiusPct * Math.sin(angleRad);
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => {
                      if (!dragState.current.moved) selectIndex(idx);
                    }}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: `translate(-50%, -50%) rotate(${-rotationDeg}deg)`,
                    }}
                    aria-label={`Spotlight ${dish.name} (${dish.region})`}
                    className={`group absolute flex h-12 w-12 items-center justify-center rounded-full border-2 p-0.5 transition-all sm:h-20 sm:w-20 ${
                      isActive
                        ? 'z-20 scale-115 border-brass bg-brass shadow-xl'
                        : 'z-10 border-brass/35 bg-indigo/90 opacity-85 hover:scale-105 hover:opacity-100'
                    }`}
                  >
                    <ProgressiveImage
                      src={dish.image}
                      alt={dish.name}
                      className="h-full w-full rounded-full object-cover pointer-events-none"
                    />
                  </button>
                );
              })}
            </motion.div>

            {/* Center 3D Zooming Brass Plate (tap/click to explode whole Indian spices!) */}
            <motion.button
              type="button"
              onClick={() => {
                if (!dragState.current.moved) setInspectIngredients((v) => !v);
              }}
              aria-label={inspectIngredients ? 'Reset dish view' : 'Inspect whole spices & vessel'}
              animate={{
                scale: inspectIngredients ? 1.18 : 1,
                rotateX: inspectIngredients ? 10 : 0,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              className="group relative z-20 flex h-34 w-34 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-brass/80 bg-indigo p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:h-56 sm:w-56"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDish.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="h-full w-full overflow-hidden rounded-full"
                >
                  <ProgressiveImage
                    src={activeDish.image}
                    alt={activeDish.name}
                    className="h-full w-full object-cover pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {/* Flying Whole Spice Sprites & Ingredient Burst */}
            <AnimatePresence>
              {inspectIngredients && (
                <div className="pointer-events-none absolute inset-0 z-30">
                  {activeDish.ingredients.slice(0, 6).map((ingredient, i) => {
                    const angleDeg = SPICE_ORBIT_ANGLES[i % SPICE_ORBIT_ANGLES.length];
                    const rad = (angleDeg * Math.PI) / 180;
                    const distPct = 42;
                    const xPct = 50 + distPct * Math.cos(rad);
                    const yPct = 50 + distPct * Math.sin(rad);

                    return (
                      <motion.div
                        key={ingredient}
                        initial={{
                          left: '50%',
                          top: '50%',
                          x: '-50%',
                          y: '-50%',
                          scale: 0.2,
                          opacity: 0,
                          rotate: -30,
                        }}
                        animate={{
                          left: `${xPct}%`,
                          top: `${yPct}%`,
                          x: '-50%',
                          y: '-50%',
                          scale: 1,
                          opacity: 1,
                          rotate: 0,
                        }}
                        exit={{
                          left: '50%',
                          top: '50%',
                          x: '-50%',
                          y: '-50%',
                          scale: 0.2,
                          opacity: 0,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 220,
                          damping: 18,
                          delay: i * 0.04,
                        }}
                        className="absolute flex items-center gap-1.5 rounded-full border border-brass/70 bg-indigo/95 px-2.5 py-1 shadow-xl backdrop-blur-xs"
                      >
                        <IndianSpiceArtwork index={i} className="h-4 w-4 shrink-0" />
                        <span className="max-w-[115px] truncate font-mono text-[10px] font-medium text-sandstone">
                          {ingredient}
                        </span>
                      </motion.div>
                    );
                  })}

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/50 bg-indigo/95 px-3 py-1 font-mono text-[10px] text-emerald-300 shadow-lg"
                  >
                    <Utensils className="h-3 w-3 text-brass" />
                    <span>{activeDish.cookingVessel}</span>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
