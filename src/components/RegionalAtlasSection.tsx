import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass, Plus } from 'lucide-react';
import { ALL_DISHES, INDIAN_REGIONS } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { formatSampleInr } from '../lib/utils';
import { DietaryMark, SpiceMeter } from './DietaryMark';

export const RegionalAtlasSection: React.FC = () => {
  const [activeRegionId, setActiveRegionId] = useState(INDIAN_REGIONS[0].id);
  const { addToCart, setSelectedDish, setOrderDrawerOpen } = useRestaurant();

  const activeRegion = INDIAN_REGIONS.find((r) => r.id === activeRegionId) ?? INDIAN_REGIONS[0];
  const regionDishes = ALL_DISHES.filter((d) => d.region === activeRegion.id);
  const signatureDish =
    ALL_DISHES.find((d) => d.id === activeRegion.signatureDishId) ?? regionDishes[0];

  return (
    <section className="bg-sandstone py-16 bg-jaali-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              Spice Atlas Across India’s Regional Kitchens
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-ink sm:text-base">
              Select any Indian culinary tradition below to inspect its whole spices, heritage
              story, and flagship dishes.
            </p>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta hover:underline"
          >
            <Compass className="h-4 w-4" />
            <span>Open Full Menu Explorer ({ALL_DISHES.length} Dishes)</span>
          </Link>
        </div>

        {/* Interactive Region Selector Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {INDIAN_REGIONS.map((region) => {
            const isSelected = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setActiveRegionId(region.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? 'bg-indigo text-sandstone shadow-md'
                    : 'border border-brass/35 bg-khadi text-ink hover:border-brass hover:bg-brass/15'
                }`}
              >
                {region.id}
              </button>
            );
          })}
        </div>

        {/* Active Region Monograph Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="mt-6 grid gap-6 rounded-3xl border border-brass/30 bg-khadi p-6 shadow-lg lg:grid-cols-12 lg:p-8"
          >
            {/* Left: Heritage & Spices */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-terracotta">
                  {activeRegion.subtitle}
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
                  {activeRegion.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                  {activeRegion.heritageNote}
                </p>

                <div className="mt-6">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-muted-ink">
                    Defining Whole Spices &amp; Pantry Staples
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeRegion.signatureSpices.map((spice) => (
                      <span
                        key={spice}
                        className="rounded-full border border-brass/35 bg-sandstone px-3 py-1 text-xs font-medium text-ink"
                      >
                        {spice}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-brass/20 pt-5">
                <Link
                  to={`/menu?region=${encodeURIComponent(activeRegion.id)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-khadi transition hover:bg-terracotta/90 sm:text-sm"
                >
                  <span>
                    Browse All {regionDishes.length} {activeRegion.id} Dishes
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Signature Dish Card + Quick Regional Trio */}
            <div className="grid min-w-0 gap-4 lg:col-span-6">
              {signatureDish && (
                <div className="grid overflow-hidden rounded-2xl border border-brass/30 bg-sandstone sm:grid-cols-12">
                  <img
                    src={signatureDish.image}
                    alt={signatureDish.name}
                    className="h-48 w-full object-cover sm:col-span-5 sm:h-full"
                  />
                  <div className="flex flex-col justify-between p-4 sm:col-span-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <DietaryMark type={signatureDish.dietary} showLabel />
                        <SpiceMeter level={signatureDish.spiceLevel} compact />
                      </div>
                      <h4 className="mt-2 font-serif text-lg font-bold text-ink">
                        {signatureDish.name}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-ink">
                        {signatureDish.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <span className="font-mono text-base font-bold text-terracotta tabular-nums">
                          {formatSampleInr(signatureDish.samplePrice)}
                        </span>
                        <span className="ml-1.5 font-mono text-[10px] text-muted-ink">Sample</span>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedDish(signatureDish)}
                          className="rounded-full border border-brass/40 bg-khadi px-3 py-1.5 text-xs font-medium text-ink hover:bg-brass/15"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(signatureDish, 1);
                            setOrderDrawerOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-indigo px-3 py-1.5 text-xs font-medium text-sandstone hover:bg-terracotta"
                        >
                          <Plus className="h-3 w-3" /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Additional dishes preview */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                {regionDishes
                  .filter((d) => d.id !== signatureDish?.id)
                  .slice(0, 2)
                  .map((dish) => (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => setSelectedDish(dish)}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-brass/25 bg-sandstone p-3 text-left transition hover:border-brass"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <DietaryMark type={dish.dietary} />
                          <span className="truncate font-serif text-sm font-semibold text-ink">
                            {dish.name}
                          </span>
                        </div>
                        <span className="mt-0.5 block font-mono text-[11px] text-muted-ink">
                          {formatSampleInr(dish.samplePrice)} · Sample
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-terracotta" />
                    </button>
                  ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
