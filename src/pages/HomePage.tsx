import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, ChefHat, Sparkles, UtensilsCrossed } from 'lucide-react';
import { ALL_DISHES, FESTIVAL_CALENDAR, MENU_CATEGORIES } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { formatSampleInr } from '../lib/utils';
import { DietaryMark } from '../components/DietaryMark';
import { DiningStripsSection } from '../components/DiningStripsSection';
import { DualHearthCompare } from '../components/DualHearthCompare';
import { EveningMoodsStrip } from '../components/EveningMoodsStrip';
import { HeroTastingCompass } from '../components/HeroTastingCompass';
import { BeverageTiltReel } from '../components/BeverageTiltReel';
import { RasoiMenuBook } from '../components/RasoiMenuBook';
import { RegionalAtlasSection } from '../components/RegionalAtlasSection';

export const HomePage: React.FC = () => {
  const { addToCart, setSelectedDish, setOrderDrawerOpen } = useRestaurant();

  const chefSpecials = ALL_DISHES.filter((d) => d.chefPick).slice(0, 6);
  const regionalThalis = ALL_DISHES.filter((d) => d.category === 'gujarati-regional-thalis').slice(
    0,
    4
  );

  return (
    <div>
      {/* ACT I: Royal Neel Indigo Asymmetric Hero + Brass Tasting Compass */}
      <HeroTastingCompass />

      <div className="divider-chhapai bg-sandstone" />

      {/* ACT II: 18 Culinary Chapters Directory */}
      <section className="bg-sandstone py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">
                Eighteen Chapters of Indian Cuisine
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-ink sm:text-base">
                Navigate from morning kulchas and live courtyard chaat to regional thalis, tandoori
                grills, coastal seafood, and hand-crafted festival mithai.
              </p>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-xs font-semibold text-sandstone transition hover:bg-terracotta sm:text-sm"
            >
              <span>Filter &amp; Search All {ALL_DISHES.length} Dishes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MENU_CATEGORIES.map((cat) => {
              const count = ALL_DISHES.filter((d) => d.category === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  to={`/menu?category=${cat.id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-brass/25 bg-khadi p-3.5 transition hover:-translate-y-0.5 hover:border-brass hover:shadow-md"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-xs text-terracotta">{cat.hindiTitle}</span>
                      <span className="font-mono text-[10px] text-muted-ink">{count} items</span>
                    </div>
                    <h3 className="mt-0.5 truncate font-serif text-base font-bold text-ink group-hover:text-terracotta">
                      {cat.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-ink">{cat.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACT III: Expanding Dining Strips & Regional India Spice Atlas */}
      <DiningStripsSection />
      <RegionalAtlasSection />

      {/* ACT IV: Interactive 3D Rasoi Granth Menu Book & 3D Beverage Reel */}
      <RasoiMenuBook />
      <BeverageTiltReel />

      {/* ACT V: Interactive Two Kitchen Fires + Regional Thalis Showcase */}
      <DualHearthCompare />

      <section className="bg-sandstone py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-brass/35 bg-khadi p-6 shadow-lg lg:grid-cols-12 lg:p-10">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-brass/40 bg-sandstone px-3 py-1 font-mono text-xs text-terracotta">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                <span>Custom Kansa Brass &amp; Banana-Leaf Platter</span>
              </div>
              <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
                Compose Your Own Regional Thali
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-base">
                Mix and match Gujarati Khaman, Surti Undhiyu, Old Delhi Murgh Makhani, Kashmiri
                Rogan Josh, 24-Hour Dal Makhani, Bajra Rotlo, and Kesar Rasmalai on an interactive
                brass platter—then order online or attach it directly to your table booking.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/thali-builder"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-khadi shadow-sm transition hover:bg-terracotta/90"
                >
                  <span>Open Thali Composer</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/menu?category=gujarati-regional-thalis"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-sandstone px-5 py-3 text-sm font-semibold text-ink transition hover:border-brass"
                >
                  <span>View Set Regional Thalis</span>
                </Link>
              </div>
            </div>

            <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-6">
              {regionalThalis.map((thali) => (
                <div
                  key={thali.id}
                  className="flex flex-col justify-between rounded-2xl border border-brass/25 bg-sandstone p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <DietaryMark type={thali.dietary} />
                      <span className="font-mono text-[11px] text-terracotta">{thali.region}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-base font-bold text-ink">{thali.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-ink">{thali.description}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-brass/20">
                    <span className="font-mono text-sm font-bold text-ink tabular-nums">
                      {formatSampleInr(thali.samplePrice)}{' '}
                      <span className="text-[10px] font-normal text-muted-ink">Sample</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedDish(thali)}
                      className="text-xs font-semibold text-terracotta hover:underline"
                    >
                      Inspect Platter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chef's Recommendations Grid */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-3xl text-ink sm:text-4xl">
                  Chef’s Rasoi Recommendations
                </h2>
                <p className="mt-1.5 text-sm text-muted-ink">
                  Signature plates highlighted by our regional master chefs—all sample priced for
                  preview.
                </p>
              </div>
              <Link
                to="/menu"
                className="text-sm font-semibold text-terracotta hover:underline"
              >
                See all dishes →
              </Link>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {chefSpecials.map((dish) => (
                <article
                  key={dish.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-brass/25 bg-khadi shadow-sm transition hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedDish(dish)}
                    className="relative h-52 w-full overflow-hidden text-left"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-indigo/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-brass">
                      <ChefHat className="h-3 w-3" /> {dish.region}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <DietaryMark type={dish.dietary} />
                        <h3 className="font-serif text-lg font-bold text-ink">{dish.name}</h3>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-ink">
                        {dish.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-brass/20 pt-3">
                      <div>
                        <span className="font-mono text-lg font-bold text-terracotta tabular-nums">
                          {formatSampleInr(dish.samplePrice)}
                        </span>
                        <span className="ml-1.5 font-mono text-[10px] text-muted-ink">Sample</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(dish, 1);
                          setOrderDrawerOpen(true);
                        }}
                        className="rounded-full bg-indigo px-4 py-1.5 text-xs font-semibold text-sandstone transition hover:bg-terracotta"
                      >
                        + Add to Tray
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACT VI: Courtyard Evening Moods + Festival Calendar */}
      <EveningMoodsStrip />

      <section className="bg-indigo py-16 text-sandstone bg-jaali-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-brass">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Seasonal Celebrations &amp; Courtyard Seating</span>
              </div>
              <h2 className="mt-3 font-display text-3xl text-sandstone sm:text-4xl">
                Every Festival Has Its Sacred Kitchen
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                From Kerala’s Onam Sadya and Maharashtra’s steamed Ukadiche Modaks to Bengal’s
                Durga Puja Bhog and Jaipur’s monsoon Malai Ghevar, explore seasonal specialties or
                reserve your exact table inside the Ānganam courtyard floor plan.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/reserve"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-khadi transition hover:bg-terracotta/90"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Pick Your Table on Floor Plan</span>
                </Link>
                <Link
                  to="/heritage"
                  className="inline-flex items-center gap-2 rounded-full border border-brass/40 px-5 py-3 text-sm font-semibold text-sandstone transition hover:bg-rosewood"
                >
                  <span>Read Vessels &amp; Heritage</span>
                </Link>
              </div>
            </div>

            <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-7">
              {FESTIVAL_CALENDAR.slice(0, 4).map((fest) => (
                <Link
                  key={fest.festival}
                  to="/menu?category=regional-festival-specials"
                  className="rounded-2xl border border-brass/25 bg-rosewood/90 p-4 transition hover:border-brass"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-brass">
                    <span>{fest.region}</span>
                    <span>{fest.month}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-bold text-sandstone">
                    {fest.festival}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted">
                    {fest.highlight}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
