import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChefHat, Flame, Leaf, Sparkles, Utensils, X } from 'lucide-react';
import { useRestaurant } from '../context/restaurantStore';
import { getCategoryName } from '../data/menuData';
import { formatSampleInr } from '../lib/utils';
import { DietaryMark, SpiceMeter } from './DietaryMark';

export const DishDetailModal: React.FC = () => {
  const { selectedDish, setSelectedDish, addToCart, setOrderDrawerOpen } = useRestaurant();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSelectedDish]);

  if (!selectedDish) return null;

  return (
    <AnimatePresence>
      <DishDetailBody
        key={selectedDish.id}
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAdd={(spicePreference, jainRequest) => {
          addToCart(selectedDish, 1, { spicePreference, jainRequest });
          setSelectedDish(null);
          setOrderDrawerOpen(true);
        }}
      />
    </AnimatePresence>
  );
};

const DishDetailBody: React.FC<{
  dish: NonNullable<ReturnType<typeof useRestaurant>['selectedDish']>;
  onClose: () => void;
  onAdd: (spicePreference: 'Mild' | 'Traditional' | 'Extra Mirchi', jainRequest: boolean) => void;
}> = ({ dish: selectedDish, onClose, onAdd }) => {
  const [spicePreference, setSpicePreference] = useState<'Mild' | 'Traditional' | 'Extra Mirchi'>(
    'Traditional'
  );
  const [jainRequest, setJainRequest] = useState(false);

  const isJainPossible = selectedDish.tags.includes('jain');

  const handleAdd = () => {
    onAdd(spicePreference, jainRequest);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-indigo/70 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-modal-title"
        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-brass/35 bg-sandstone shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-indigo/85 p-2 text-sandstone transition hover:bg-terracotta"
          aria-label="Close dish details"
        >
          <X className="h-5 w-5" />
        </button>

          <div className="grid md:grid-cols-12">
            {/* Image & Origin Showcase */}
            <div className="relative bg-indigo md:col-span-5">
              <img
                src={selectedDish.image}
                alt={selectedDish.name}
                className="h-64 w-full object-cover md:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo via-indigo/80 to-transparent p-5 text-sandstone">
                <div className="font-mono text-[11px] uppercase tracking-wider text-brass">
                  {selectedDish.region} · {selectedDish.subRegion ?? 'Regional Kitchen'}
                </div>
                {selectedDish.regionalName && (
                  <div className="mt-0.5 font-serif text-lg text-sandstone">
                    {selectedDish.regionalName}
                  </div>
                )}
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-rosewood/90 px-2.5 py-1 font-mono text-[11px] text-ivory-muted">
                  <Utensils className="h-3 w-3 text-brass" />
                  <span>Vessel: {selectedDish.cookingVessel}</span>
                </div>
              </div>
            </div>

            {/* Culinary & Ordering Detail */}
            <div className="p-6 md:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <DietaryMark type={selectedDish.dietary} showLabel />
                <span className="rounded-full bg-brass/15 px-2.5 py-0.5 font-mono text-[11px] text-ink">
                  {getCategoryName(selectedDish.category)}
                </span>
                {selectedDish.chefPick && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-terracotta">
                    <ChefHat className="h-3 w-3" /> Chef’s Pick
                  </span>
                )}
              </div>

              <h2
                id="dish-modal-title"
                className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl"
              >
                {selectedDish.name}
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold text-terracotta tabular-nums">
                    {formatSampleInr(selectedDish.samplePrice)}
                  </span>
                  <span className="rounded border border-brass/30 bg-khadi px-1.5 py-0.5 font-mono text-[10px] text-muted-ink">
                    Sample Price
                  </span>
                </div>
                <SpiceMeter level={selectedDish.spiceLevel} />
              </div>

              {selectedDish.unitLabel && (
                <p className="mt-1 font-mono text-xs text-muted-ink">{selectedDish.unitLabel}</p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-ink/90">
                {selectedDish.description}
              </p>

              {/* Key Ingredients */}
              <div className="mt-5">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-ink">
                  Key Ingredients & Aromatics
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedDish.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full border border-brass/30 bg-khadi px-2.5 py-1 text-xs text-ink"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Flavor Profile Bars */}
              {selectedDish.flavorProfile && (
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-brass/25 bg-khadi p-3.5 sm:grid-cols-4">
                  {(
                    [
                      ['Warmth', selectedDish.flavorProfile.warmth],
                      ['Earthiness', selectedDish.flavorProfile.earthiness],
                      ['Tang', selectedDish.flavorProfile.tang],
                      ['Richness', selectedDish.flavorProfile.richness],
                    ] as const
                  ).map(([label, score]) => (
                    <div key={label}>
                      <div className="flex justify-between font-mono text-[10px] text-muted-ink">
                        <span>{label}</span>
                        <span>{score}/5</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-sandstone">
                        <div
                          className="h-full rounded-full bg-terracotta"
                          style={{ width: `${(score / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Allergens & Pairing */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-brass/20 bg-khadi/70 p-3 text-xs">
                  <div className="font-mono text-[10px] uppercase text-muted-ink">Allergens</div>
                  <div className="mt-1 font-medium text-ink">
                    {selectedDish.allergens.length > 0
                      ? selectedDish.allergens.join(' · ')
                      : 'No major allergens listed'}
                  </div>
                </div>
                <div className="rounded-xl border border-brass/20 bg-khadi/70 p-3 text-xs">
                  <div className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-emerald">
                    <Sparkles className="h-3 w-3" /> Recommended Pairing
                  </div>
                  <div className="mt-1 font-medium text-ink">{selectedDish.pairingSuggestion}</div>
                </div>
              </div>

              {/* Spice Customization & Add */}
              <div className="mt-5 border-t border-brass/20 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase text-muted-ink">
                      Spice Preference
                    </div>
                    <div className="mt-1.5 flex gap-1.5">
                      {(['Mild', 'Traditional', 'Extra Mirchi'] as const).map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => setSpicePreference(sp)}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition ${
                            spicePreference === sp
                              ? 'bg-indigo text-sandstone'
                              : 'border border-brass/30 bg-khadi text-ink hover:bg-brass/10'
                          }`}
                        >
                          {sp === 'Extra Mirchi' && <Flame className="h-3 w-3 text-terracotta" />}
                          {sp}
                        </button>
                      ))}
                    </div>
                  </div>

                  {isJainPossible && (
                    <button
                      type="button"
                      onClick={() => setJainRequest((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        jainRequest
                          ? 'border-emerald bg-emerald text-khadi'
                          : 'border-emerald/40 bg-khadi text-emerald hover:bg-emerald/10'
                      }`}
                    >
                      <Leaf className="h-3.5 w-3.5" />
                      <span>Jain Preparation (No Onion/Garlic)</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-khadi shadow-md transition hover:bg-terracotta/90"
                >
                  <span>Add to Courtyard Tray · {formatSampleInr(selectedDish.samplePrice)}</span>
                </button>
              </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
