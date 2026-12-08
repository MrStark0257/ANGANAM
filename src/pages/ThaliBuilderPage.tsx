import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarCheck, Check, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { THALI_COMPOSER_GROUPS } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { assetUrl, formatSampleInr } from '../lib/utils';
import type { DishItem } from '../types/menu';
import { DietaryMark } from '../components/DietaryMark';

type PlatterVessel = 'kansa-brass' | 'banana-leaf';

export const ThaliBuilderPage: React.FC = () => {
  const [vessel, setVessel] = useState<PlatterVessel>('kansa-brass');
  const [selections, setSelections] = useState<Record<string, string>>({
    starter: THALI_COMPOSER_GROUPS[0].choices[0].id,
    curry1: THALI_COMPOSER_GROUPS[1].choices[0].id,
    curry2: THALI_COMPOSER_GROUPS[2].choices[0].id,
    dal: THALI_COMPOSER_GROUPS[3].choices[0].id,
    breadRice: THALI_COMPOSER_GROUPS[4].choices[0].id,
    sweetDrink: THALI_COMPOSER_GROUPS[5].choices[0].id,
  });

  const { addToCart, setOrderDrawerOpen } = useRestaurant();

  const chosenItems = useMemo(() => {
    return THALI_COMPOSER_GROUPS.map((group) => {
      const selectedId = selections[group.slotKey];
      const choice = group.choices.find((c) => c.id === selectedId) ?? group.choices[0];
      return { group, choice };
    });
  }, [selections]);

  const totalPrice = useMemo(
    () => chosenItems.reduce((sum, { choice }) => sum + choice.samplePrice, 0),
    [chosenItems]
  );

  const uniqueRegions = useMemo(
    () => Array.from(new Set(chosenItems.map((i) => i.choice.region))),
    [chosenItems]
  );

  const isPureVeg = chosenItems.every((i) => i.choice.dietary === 'veg');

  const applyPreset = (preset: 'gujarati-royal' | 'south-sadya' | 'pan-india-feast') => {
    if (preset === 'gujarati-royal') {
      setVessel('kansa-brass');
      setSelections({
        starter: 'slot-dhokla',
        curry1: 'slot-undhiyu',
        curry2: 'slot-palak-paneer',
        dal: 'slot-gujarati-dal',
        breadRice: 'slot-bajra-thepla',
        sweetDrink: 'slot-gulab-lassi',
      });
    } else if (preset === 'south-sadya') {
      setVessel('banana-leaf');
      setSelections({
        starter: 'slot-vada',
        curry1: 'slot-avial',
        curry2: 'slot-goan-prawn',
        dal: 'slot-sambhar',
        breadRice: 'slot-parotta-curd',
        sweetDrink: 'slot-payasam-kaapi',
      });
    } else {
      setVessel('kansa-brass');
      setSelections({
        starter: 'slot-galouti',
        curry1: 'slot-butter-chicken',
        curry2: 'slot-rogan-josh',
        dal: 'slot-dal-makhani',
        breadRice: 'slot-naan-rice',
        sweetDrink: 'slot-rasmalai-chai',
      });
    }
  };

  const handleAddThaliToTray = () => {
    const summaryText = chosenItems.map((i) => i.choice.label).join(' · ');
    const customDish: DishItem = {
      id: `custom-thali-${vessel}-${Object.values(selections).join('-')}`,
      name:
        vessel === 'kansa-brass'
          ? 'Custom Kansa Brass Courtyard Thali'
          : 'Custom Banana-Leaf Sadya Thali',
      category: 'gujarati-regional-thalis',
      region: uniqueRegions[0] ?? 'Gujarati',
      dietary: isPureVeg ? 'veg' : 'non-veg',
      tags: isPureVeg ? ['veg'] : ['non-veg'],
      spiceLevel: 2,
      samplePrice: totalPrice,
      description: summaryText,
      ingredients: chosenItems.map((i) => i.choice.label),
      cookingVessel: vessel === 'kansa-brass' ? 'Hand-Beaten Kansa Brass' : 'Fresh Banana Leaf',
      allergens: ['See individual courses'],
      pairingSuggestion: 'Includes chosen beverage & sweet',
      image:
        vessel === 'kansa-brass'
          ? assetUrl('/images/hero-brass-thali.webp')
          : assetUrl('/images/cat-south-indian.webp'),
    };

    addToCart(customDish, 1, {
      notes: summaryText,
    });
    setOrderDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-sandstone pb-16">
      {/* Banner */}
      <section className="bg-indigo py-12 text-sandstone bg-jaali-dark border-b border-brass/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-4xl text-sandstone sm:text-5xl">
                Interactive Thali Composer
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-ivory-muted sm:text-base">
                Build your custom regional feast on hand-beaten Kansa brass or a fresh emerald
                banana leaf. Select all six courses below and send straight to your order or table
                booking.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyPreset('gujarati-royal')}
                className="rounded-full border border-brass/40 bg-rosewood px-3.5 py-2 text-xs font-medium text-sandstone hover:border-brass"
              >
                Preset: Gujarati Royal
              </button>
              <button
                type="button"
                onClick={() => applyPreset('south-sadya')}
                className="rounded-full border border-brass/40 bg-rosewood px-3.5 py-2 text-xs font-medium text-sandstone hover:border-brass"
              >
                Preset: Coastal Leaf
              </button>
              <button
                type="button"
                onClick={() => applyPreset('pan-india-feast')}
                className="rounded-full border border-brass/40 bg-rosewood px-3.5 py-2 text-xs font-medium text-sandstone hover:border-brass"
              >
                Preset: Shahi North-West
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Visual Platter Canvas */}
        <div className="min-w-0 lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-brass/35 bg-khadi p-5 shadow-xl">
            {/* Vessel Switcher */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-ink">
                Serving Platter
              </span>
              <div className="inline-flex rounded-full border border-brass/35 bg-sandstone p-1">
                <button
                  type="button"
                  onClick={() => setVessel('kansa-brass')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    vessel === 'kansa-brass' ? 'bg-brass text-indigo' : 'text-ink'
                  }`}
                >
                  Kansa Brass
                </button>
                <button
                  type="button"
                  onClick={() => setVessel('banana-leaf')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    vessel === 'banana-leaf' ? 'bg-emerald text-khadi' : 'text-ink'
                  }`}
                >
                  Banana Leaf
                </button>
              </div>
            </div>

            {/* Interactive Platter Visualization */}
            <div className="relative mx-auto mt-5 flex aspect-square w-full max-w-[332px] items-center justify-center">
              <div
                style={
                  vessel === 'kansa-brass'
                    ? {
                        background:
                          'radial-gradient(circle at 34% 28%, #E6C77E 0%, #C79740 42%, #9B6C1F 82%, #724C12 100%)',
                        boxShadow:
                          'inset 0 0 0 8px rgba(112, 74, 15, 0.45), inset 0 8px 26px rgba(255, 240, 195, 0.4), 0 22px 45px rgba(19, 27, 36, 0.25)',
                      }
                    : {
                        background:
                          'radial-gradient(circle at 32% 30%, #427A5A 0%, #2E5A44 55%, #1B3B2B 100%)',
                        boxShadow:
                          'inset 0 0 0 4px rgba(143, 196, 159, 0.35), 0 22px 45px rgba(19, 27, 36, 0.25)',
                      }
                }
                className={`relative h-full w-full transition-all duration-300 ${
                  vessel === 'kansa-brass'
                    ? 'rounded-full border-[5px] border-[#DFB968]'
                    : 'rounded-[46%_54%_46%_54%/54%_46%_54%_46%] border-2 border-[#67A07D]'
                }`}
              >
                {/* Decorative Concentric Etched Brass Rim / Banana Leaf Midrib */}
                {vessel === 'kansa-brass' ? (
                  <>
                    <div className="pointer-events-none absolute inset-3 rounded-full border border-[#F5DF9F]/45" />
                    <div className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-[#5A3B0D]/25" />
                  </>
                ) : (
                  <svg
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
                    aria-hidden="true"
                  >
                    <path d="M8 50 Q50 47 92 50" stroke="#CFE9D5" strokeWidth="1.2" fill="none" />
                    {[20, 34, 48, 62, 76].map((x) => (
                      <g key={x}>
                        <path
                          d={`M${x} 49 Q${x + 6} 26 ${x + 12} 10`}
                          stroke="#CFE9D5"
                          strokeWidth="0.6"
                          fill="none"
                        />
                        <path
                          d={`M${x} 51 Q${x + 6} 74 ${x + 12} 90`}
                          stroke="#CFE9D5"
                          strokeWidth="0.6"
                          fill="none"
                        />
                      </g>
                    ))}
                  </svg>
                )}

                {/* Radial Katori Bowls — wrapped so centering translate stays separate from Framer scale */}
                {chosenItems.map(({ group, choice }, index) => {
                  const angleDeg = index * 60 - 90;
                  const rad = (angleDeg * Math.PI) / 180;
                  const radiusPct = 32;
                  const leftPct = 50 + radiusPct * Math.cos(rad);
                  const topPct = 50 + radiusPct * Math.sin(rad);

                  return (
                    <div
                      key={group.slotKey}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    >
                      <motion.button
                        key={choice.id}
                        type="button"
                        onClick={() => {
                          document
                            .getElementById(`slot-${group.slotKey}`)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        initial={{ y: -36, scale: 0.72, opacity: 0.35 }}
                        animate={{ y: 0, scale: 1, opacity: 1 }}
                        whileHover={{ scale: 1.08 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                        title={`${choice.label} (${choice.region}) — Click to customize`}
                        className="group flex flex-col items-center focus:outline-none"
                      >
                        <div className="h-16 w-16 overflow-hidden rounded-full border-[3px] border-[#F0D38C] bg-sandstone shadow-[0_8px_18px_rgba(0,0,0,0.45)] sm:h-[72px] sm:w-[72px]">
                          <img
                            src={choice.image}
                            alt={choice.label}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="-mt-2.5 max-w-[92px] truncate rounded-full border border-brass/40 bg-indigo/95 px-2 py-0.5 font-mono text-[8.5px] font-medium text-sandstone shadow-md">
                          {choice.label}
                        </span>
                      </motion.button>
                    </div>
                  );
                })}

                {/* Center Seal */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#F0D38C]/70 bg-indigo/92 text-center text-sandstone shadow-lg">
                  <span className="font-serif text-xs leading-none text-brass">आंगनम्</span>
                  <span className="mt-0.5 font-mono text-[8px] text-ivory-muted">
                    {uniqueRegions.length} Reg.
                  </span>
                </div>
              </div>
            </div>

            {/* Live Ticket Summary */}
            <div className="mt-5 rounded-2xl border border-brass/30 bg-sandstone p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DietaryMark type={isPureVeg ? 'veg' : 'non-veg'} showLabel />
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald">
                  <Sparkles className="h-3 w-3" /> {uniqueRegions.join(' · ')}
                </span>
              </div>

              <div className="mt-3 space-y-1.5 border-t border-brass/20 pt-3">
                {chosenItems.map(({ group, choice }) => (
                  <div
                    key={group.slotKey}
                    className="flex items-center justify-between text-xs text-ink"
                  >
                    <span className="truncate pr-2">{choice.label}</span>
                    <span className="font-mono font-semibold tabular-nums text-muted-ink">
                      {formatSampleInr(choice.samplePrice)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-baseline justify-between border-t border-brass/30 pt-3">
                <div>
                  <span className="text-sm font-semibold text-ink">Composed Platter Total</span>
                  <span className="block font-mono text-[10px] text-muted-ink">
                    Sample Indicative Pricing
                  </span>
                </div>
                <span className="font-mono text-2xl font-bold text-terracotta tabular-nums">
                  {formatSampleInr(totalPrice)}
                </span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAddThaliToTray}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta px-4 py-3 text-xs font-semibold text-khadi shadow transition hover:bg-terracotta/90"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Thali to Tray</span>
                </button>
                <Link
                  to="/reserve"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-indigo bg-khadi px-4 py-3 text-xs font-semibold text-indigo transition hover:bg-indigo hover:text-sandstone"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Reserve Courtyard</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Course Selection Grid */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              Customize Each Katori Bowl
            </h2>
            <button
              type="button"
              onClick={() => applyPreset('gujarati-royal')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Default
            </button>
          </div>

          {THALI_COMPOSER_GROUPS.map((group) => {
            const currentId = selections[group.slotKey];
            return (
              <section
                id={`slot-${group.slotKey}`}
                key={group.slotKey}
                className="rounded-3xl border border-brass/25 bg-khadi p-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-bold text-ink">{group.title}</h3>
                  <span className="font-serif text-sm text-terracotta">{group.hindi}</span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {group.choices.map((choice) => {
                    const isPicked = currentId === choice.id;
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() =>
                          setSelections((prev) => ({ ...prev, [group.slotKey]: choice.id }))
                        }
                        className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                          isPicked
                            ? 'border-terracotta bg-terracotta/10 shadow-sm'
                            : 'border-brass/25 bg-sandstone hover:border-brass'
                        }`}
                      >
                        <img
                          src={choice.image}
                          alt={choice.label}
                          className="h-14 w-14 shrink-0 rounded-full border border-brass/40 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <DietaryMark type={choice.dietary} />
                            <span className="font-mono text-[10px] text-muted-ink">
                              {choice.region}
                            </span>
                          </div>
                          <div className="mt-1 truncate font-serif text-sm font-bold text-ink">
                            {choice.label}
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-ink">
                            <span className="truncate">{choice.subLabel}</span>
                            <span className="ml-2 font-mono font-semibold text-terracotta tabular-nums">
                              {formatSampleInr(choice.samplePrice)}
                            </span>
                          </div>
                        </div>
                        {isPicked && (
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-khadi">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
