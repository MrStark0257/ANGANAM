import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles, Utensils } from 'lucide-react';
import { FESTIVAL_CALENDAR, HERITAGE_VESSELS, INDIAN_REGIONS } from '../data/menuData';
import { assetUrl } from '../lib/utils';

export const HeritagePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-sandstone pb-16">
      {/* Banner */}
      <section className="bg-indigo py-14 text-sandstone bg-jaali-dark border-b border-brass/25">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h1 className="font-display text-4xl text-sandstone sm:text-5xl">
              Craft, Vessels &amp; India’s Living Spice Traditions
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ivory-muted sm:text-base">
              In Indian kitchens, the vessel transforms the dish as profoundly as the spice blend.
              From 450°C clay mitti tandoors and tin-lined copper degs to Kerala soapstone
              kalchattis and Kansa bronze thalis, Ānganam preserves traditional technique at every
              station.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-xs font-semibold text-indigo"
              >
                <span>Browse All 18 Categories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/reserve"
                className="inline-flex items-center gap-2 rounded-full border border-brass/40 px-5 py-2.5 text-xs font-semibold text-sandstone"
              >
                <span>Book Chef’s Tandoor Counter</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-brass/35 shadow-2xl">
              <img
                src={assetUrl('/images/hearth-full.webp')}
                alt="Copper dum handis over embers beside brass banana-leaf steamer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Traditional Cooking Vessels */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl text-ink sm:text-4xl">
          Four Vessels of the Courtyard Rasoi
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-ink">
          Every recipe in our menu lists its authentic cooking vessel inside its Dish Detail card.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {HERITAGE_VESSELS.map((v) => (
            <article
              key={v.name}
              className="rounded-3xl border border-brass/30 bg-khadi p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif text-lg text-terracotta">{v.hindi}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo px-3 py-1 font-mono text-[10px] text-brass">
                  <Flame className="h-3 w-3 text-terracotta" /> {v.temp}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold text-ink">{v.name}</h3>
              <div className="mt-1 font-mono text-xs text-emerald">Origin: {v.region}</div>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">{v.role}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Festival Calendar */}
      <section className="bg-indigo py-14 text-sandstone bg-jaali-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-brass/40 shadow-2xl">
                <img
                  src={assetUrl('/images/cat-festival.webp')}
                  alt="Indian festive specialties with Ukadiche Modak, Malai Ghevar, Gujiya, Pongal and glowing brass diya"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-brass">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Utsav Rasoi Calendar</span>
              </div>
              <h2 className="mt-2 font-display text-3xl text-sandstone sm:text-4xl">
                Regional &amp; Festival Culinary Calendar
              </h2>
              <p className="mt-2 text-sm text-ivory-muted">
                Every celebratory plate shown below is available in our{' '}
                <Link to="/menu?category=regional-festival-specials" className="text-brass underline">
                  Regional &amp; Festival-Specials
                </Link>{' '}
                chapter.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {FESTIVAL_CALENDAR.map((fest) => (
                  <div
                    key={fest.festival}
                    className="rounded-2xl border border-brass/25 bg-rosewood p-4"
                  >
                    <div className="flex justify-between font-mono text-[10px] text-brass">
                      <span>{fest.region}</span>
                      <span>{fest.month}</span>
                    </div>
                    <h3 className="mt-1 font-serif text-lg font-bold text-sandstone">
                      {fest.festival}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted">
                      {fest.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Spice Directory */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl text-ink">12+ Regional Spice Profiles</h2>
          <Link to="/menu" className="text-sm font-semibold text-terracotta hover:underline">
            Explore dishes by region →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDIAN_REGIONS.map((reg) => (
            <Link
              key={reg.id}
              to={`/menu?region=${encodeURIComponent(reg.id)}`}
              className="rounded-2xl border border-brass/25 bg-khadi p-5 transition hover:border-brass hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-ink">{reg.id}</h3>
                <Utensils className="h-4 w-4 text-brass" />
              </div>
              <p className="mt-1 text-xs text-muted-ink">{reg.subtitle}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {reg.signatureSpices.slice(0, 4).map((sp) => (
                  <span
                    key={sp}
                    className="rounded-full bg-sandstone px-2.5 py-0.5 font-mono text-[10px] text-ink"
                  >
                    {sp}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
