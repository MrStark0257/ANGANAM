import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, ChefHat, Flame, LayoutGrid, Leaf, RotateCcw, Search, Sparkles, Utensils } from 'lucide-react';
import { ALL_DISHES, INDIAN_REGIONS, MENU_CATEGORIES } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { formatSampleInr } from '../lib/utils';
import type { DishItem, IndianRegion, MenuCategoryId } from '../types/menu';
import { DietaryMark, SpiceMeter } from '../components/DietaryMark';
import { RasoiMenuBook } from '../components/RasoiMenuBook';

type DietaryFilter = 'all' | 'veg' | 'non-veg' | 'jain' | 'gluten-free' | 'chef';
type HeatFilter = 'all' | 'mild' | 'medium' | 'hot';

export const MenuPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = (searchParams.get('category') as MenuCategoryId | null) || 'all';
  const selectedRegion = (searchParams.get('region') as IndianRegion | null) || 'all';

  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [heatFilter, setHeatFilter] = useState<HeatFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'ledger' | 'book'>('ledger');

  const { cart, addToCart, setSelectedDish, setOrderDrawerOpen } = useRestaurant();

  const updateUrlFilters = (cat: MenuCategoryId | 'all', reg: IndianRegion | 'all') => {
    const next = new URLSearchParams();
    if (cat !== 'all') next.set('category', cat);
    if (reg !== 'all') next.set('region', reg);
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (cat: MenuCategoryId | 'all') => {
    updateUrlFilters(cat, selectedRegion);
  };

  const handleRegionChange = (reg: IndianRegion | 'all') => {
    updateUrlFilters(selectedCategory, reg);
  };

  const resetFilters = () => {
    setDietaryFilter('all');
    setHeatFilter('all');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_DISHES.filter((dish) => {
      if (selectedCategory !== 'all' && dish.category !== selectedCategory) return false;
      if (selectedRegion !== 'all' && dish.region !== selectedRegion) return false;

      if (dietaryFilter === 'veg' && dish.dietary !== 'veg') return false;
      if (dietaryFilter === 'non-veg' && dish.dietary !== 'non-veg') return false;
      if (dietaryFilter === 'jain' && !dish.tags.includes('jain')) return false;
      if (dietaryFilter === 'gluten-free' && !dish.tags.some((t) => t.startsWith('gluten-free')))
        return false;
      if (dietaryFilter === 'chef' && !dish.chefPick) return false;

      if (heatFilter === 'mild' && dish.spiceLevel > 1) return false;
      if (heatFilter === 'medium' && dish.spiceLevel !== 2) return false;
      if (heatFilter === 'hot' && dish.spiceLevel < 3) return false;

      if (q) {
        const haystack = [
          dish.name,
          dish.regionalName ?? '',
          dish.region,
          dish.subRegion ?? '',
          dish.description,
          dish.cookingVessel,
          ...dish.ingredients,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedRegion, dietaryFilter, heatFilter, searchQuery]);

  const groupedByCategory = useMemo(() => {
    const activeCats =
      selectedCategory === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === selectedCategory);

    return activeCats
      .map((cat) => ({
        category: cat,
        dishes: filteredDishes.filter((d) => d.category === cat.id),
      }))
      .filter((group) => group.dishes.length > 0);
  }, [filteredDishes, selectedCategory]);

  const getCartCount = (dishId: string) =>
    cart.filter((i) => i.dish.id === dishId).reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-sandstone">
      {/* Header Banner */}
      <section className="bg-indigo py-12 text-sandstone bg-jaali-dark border-b border-brass/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-4xl text-sandstone sm:text-5xl">
                The Grand Indian Menu
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
                {ALL_DISHES.length} dishes across all 18 regional chapters—covering North, South,
                Gujarat, Rajasthan, Punjab, Maharashtra, Bengal, Hyderabad, Kashmir, Goa, Kerala,
                and pan-India festival kitchens.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <div className="inline-flex rounded-full border border-brass/40 bg-rosewood p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('ledger')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    viewMode === 'ledger' ? 'bg-brass text-indigo' : 'text-ivory-muted hover:text-sandstone'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Searchable Ledger</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('book')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    viewMode === 'book' ? 'bg-terracotta text-khadi' : 'text-ivory-muted hover:text-sandstone'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>3D Granth Book</span>
                </button>
              </div>
              <div className="rounded-2xl border border-brass/35 bg-rosewood px-4 py-3 text-xs text-ivory-muted">
                <strong className="font-mono text-brass">Sample Pricing Notice:</strong> All menu
                prices shown are clearly marked placeholder sample prices (₹) for preview until final
                restaurant rates are configured.
              </div>
            </div>
          </div>

          {/* Search & Dietary Filters */}
          <div className="mt-8 grid items-start gap-3 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brass" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dish, spice, ingredient, region (e.g. Undhiyu, Biryani, Saffron)..."
                  aria-label="Search menu dishes"
                  className="w-full rounded-full border border-brass/35 bg-rosewood py-2.5 pl-10 pr-4 text-sm text-sandstone placeholder:text-ivory-muted/60 focus:border-brass focus:outline-none"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-2 lg:col-span-7">
              <select
                value={selectedRegion}
                onChange={(e) => handleRegionChange(e.target.value as IndianRegion | 'all')}
                aria-label="Filter by Indian Region"
                className="rounded-full border border-brass/35 bg-rosewood px-4 py-2 text-xs font-medium text-sandstone focus:border-brass focus:outline-none"
              >
                <option value="all">All 12+ Regions</option>
                {INDIAN_REGIONS.map((reg) => (
                  <option key={reg.id} value={reg.id}>
                    {reg.id}
                  </option>
                ))}
              </select>

              {(
                [
                  ['all', 'All Dietary'],
                  ['veg', 'Pure Veg'],
                  ['non-veg', 'Non-Veg'],
                  ['jain', 'Jain-Friendly'],
                  ['gluten-free', 'Gluten-Free'],
                  ['chef', 'Chef’s Picks'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDietaryFilter(key)}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium transition ${
                    dietaryFilter === key
                      ? 'bg-brass text-indigo font-semibold'
                      : 'border border-brass/30 bg-rosewood text-ivory-muted hover:border-brass hover:text-sandstone'
                  }`}
                >
                  {key === 'jain' && <Leaf className="h-3 w-3" />}
                  {key === 'chef' && <ChefHat className="h-3 w-3" />}
                  <span>{label}</span>
                </button>
              ))}

              <select
                value={heatFilter}
                onChange={(e) => setHeatFilter(e.target.value as HeatFilter)}
                aria-label="Filter by spice level"
                className="rounded-full border border-brass/35 bg-rosewood px-3.5 py-2 text-xs font-medium text-sandstone focus:border-brass focus:outline-none"
              >
                <option value="all">Any Spice Level</option>
                <option value="mild">Sweet / Mild</option>
                <option value="medium">Balanced Heat</option>
                <option value="hot">Bold &amp; Fiery</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout: 3D Book OR Category Rail + Dish Cards */}
      {viewMode === 'book' ? (
        <RasoiMenuBook scrollDriven={false} />
      ) : (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Category Navigation Sidebar / Rail */}
          <aside className="min-w-0 lg:col-span-3" aria-label="Menu Categories">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-bold text-ink">18 Culinary Chapters</h2>
                {(selectedCategory !== 'all' ||
                  selectedRegion !== 'all' ||
                  dietaryFilter !== 'all' ||
                  heatFilter !== 'all' ||
                  searchQuery) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                )}
              </div>

              <div className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('all')}
                  className={`flex shrink-0 items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    selectedCategory === 'all'
                      ? 'bg-indigo text-sandstone'
                      : 'border border-brass/25 bg-khadi text-ink hover:border-brass'
                  }`}
                >
                  <span>All 18 Chapters</span>
                  <span className="ml-2 font-mono text-[10px] opacity-80">{ALL_DISHES.length}</span>
                </button>

                {MENU_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  const count = ALL_DISHES.filter((d) => d.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`flex shrink-0 items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        isActive
                          ? 'bg-terracotta text-khadi font-semibold'
                          : 'border border-brass/20 bg-khadi text-ink hover:border-brass'
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span className="ml-2 font-mono text-[10px] opacity-80">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Filtered Menu Sections */}
          <div className="min-w-0 lg:col-span-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-ink">
              <span>
                Showing <strong className="font-mono text-ink">{filteredDishes.length}</strong>{' '}
                authentic dishes
                {selectedRegion !== 'all' ? ` from ${selectedRegion}` : ''}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald">
                <Sparkles className="h-3.5 w-3.5" /> Tap any dish for full spice, allergen &amp;
                vessel details
              </span>
            </div>

            {groupedByCategory.length === 0 ? (
              <div className="rounded-3xl border border-brass/30 bg-khadi p-10 text-center">
                <h3 className="font-serif text-2xl font-bold text-ink">
                  No matching courtyard dishes found
                </h3>
                <p className="mt-2 text-sm text-muted-ink">
                  Try widening your dietary, region, or heat filter—or reset all filters to inspect
                  the complete 18-chapter menu.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-khadi"
                >
                  <RotateCcw className="h-4 w-4" /> Show Complete Menu
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {groupedByCategory.map(({ category, dishes }) => (
                  <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                    {/* Category Header Card */}
                    <div className="grid overflow-hidden rounded-3xl border border-brass/30 bg-khadi sm:grid-cols-12">
                      <img
                        src={category.image}
                        alt={category.name}
                        loading="lazy"
                        className="h-40 w-full object-cover sm:col-span-4 sm:h-full"
                      />
                      <div className="flex min-w-0 flex-col justify-center p-5 sm:col-span-8">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-serif text-sm text-terracotta">
                            {category.hindiTitle}
                          </span>
                          <span className="font-mono text-[11px] text-muted-ink">
                            {category.featuredRegion}
                          </span>
                        </div>
                        <h2
                          id={`cat-${category.id}`}
                          className="mt-1 font-display text-2xl text-ink sm:text-3xl"
                        >
                          {category.name}
                        </h2>
                        <p className="mt-1.5 text-sm text-muted-ink">{category.tagline}</p>
                      </div>
                    </div>

                    {/* Dish Grid */}
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {dishes.map((dish: DishItem) => {
                        const qtyInCart = getCartCount(dish.id);
                        return (
                          <article
                            key={dish.id}
                            className="flex min-w-0 flex-col justify-between rounded-2xl border border-brass/25 bg-khadi p-4 transition hover:border-brass hover:shadow-md"
                          >
                            <div className="flex gap-3.5">
                              <button
                                type="button"
                                onClick={() => setSelectedDish(dish)}
                                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-brass/20"
                                aria-label={`View details for ${dish.name}`}
                              >
                                <img
                                  src={dish.image}
                                  alt={dish.name}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                />
                              </button>

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-1.5">
                                  <div className="flex items-center gap-1.5">
                                    <DietaryMark type={dish.dietary} />
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-terracotta">
                                      {dish.region}
                                    </span>
                                  </div>
                                  <SpiceMeter level={dish.spiceLevel} compact />
                                </div>

                                <button
                                  type="button"
                                  onClick={() => setSelectedDish(dish)}
                                  className="mt-1 text-left"
                                >
                                  <h3 className="font-serif text-base font-bold leading-snug text-ink hover:text-terracotta">
                                    {dish.name}
                                  </h3>
                                </button>

                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-ink">
                                  {dish.description}
                                </p>

                                <div className="mt-2 flex flex-wrap gap-1">
                                  {dish.tags.includes('jain') && (
                                    <span className="rounded bg-emerald/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald">
                                      Jain Opt
                                    </span>
                                  )}
                                  {dish.chefPick && (
                                    <span className="rounded bg-brass/20 px-1.5 py-0.5 font-mono text-[10px] text-ink">
                                      Chef’s Pick
                                    </span>
                                  )}
                                  {dish.festivalName && (
                                    <span className="rounded bg-terracotta/10 px-1.5 py-0.5 font-mono text-[10px] text-terracotta">
                                      {dish.festivalName}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="mt-3.5 flex items-center justify-between border-t border-brass/20 pt-3">
                              <div>
                                <span className="font-mono text-base font-bold text-ink tabular-nums">
                                  {formatSampleInr(dish.samplePrice)}
                                </span>
                                <span className="ml-1.5 rounded border border-brass/25 bg-sandstone px-1.5 py-0.5 font-mono text-[9px] uppercase text-muted-ink">
                                  Sample
                                </span>
                                <div className="mt-0.5 flex items-center gap-1 font-mono text-[10px] text-muted-ink">
                                  <Utensils className="h-2.5 w-2.5 text-brass" />
                                  <span className="truncate max-w-[160px]">{dish.cookingVessel}</span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setSelectedDish(dish)}
                                  className="rounded-full border border-brass/35 bg-sandstone px-3 py-1.5 text-xs font-medium text-ink hover:bg-brass/15"
                                >
                                  Ingredients
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    addToCart(dish, 1);
                                    setOrderDrawerOpen(true);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-full bg-indigo px-3.5 py-1.5 text-xs font-semibold text-sandstone transition hover:bg-terracotta"
                                >
                                  {dish.spiceLevel >= 3 && <Flame className="h-3 w-3 text-brass" />}
                                  <span>{qtyInCart > 0 ? `+ Add (${qtyInCart})` : '+ Add'}</span>
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      )}
    </div>
  );
};
