import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { assetUrl } from '../lib/utils';

const COURTYARD_EVENINGS = [
  {
    id: 'sufi-sitar',
    day: 'FRIDAY EVENINGS',
    title: 'Sufi & Sitar Courtyard',
    category: 'Live Acoustic',
    description:
      'Unplugged sitar and tabla beneath warm amber jharokha lanterns paired with Kashmiri Kahwa and Galouti service.',
    image: assetUrl('/images/cat-north-indian.webp'),
    tilt: '-2.2deg',
  },
  {
    id: 'royal-thali-sunday',
    day: 'SUNDAY NOON & DUSK',
    title: 'Royal Kansa Thali Feast',
    category: 'Grand Gathering',
    description:
      'Long family tables laid with unlimited Gujarati, Rajasthani, and Kerala Banana-Leaf Sadya platters.',
    image: assetUrl('/images/cat-thalis.webp'),
    tilt: '1.6deg',
  },
  {
    id: 'chaat-chai-sunset',
    day: 'DAILY · 4 PM – 7 PM',
    title: 'Sunset Chaat & Kulhad Chai',
    category: 'Verandah Social',
    description:
      'Live golgappa pouring, crisp Raj Kachori, and fresh ginger-cardamom masala chai brewed in clay kulhads.',
    image: assetUrl('/images/cat-chaat.webp'),
    tilt: '-1.8deg',
  },
  {
    id: 'coastal-supper',
    day: 'SATURDAY NIGHTS',
    title: 'Konkan & Malabar Tide Table',
    category: 'Coastal Catch',
    description:
      'Smoked Karimeen Pollichathu, Mangalorean Prawn Ghee Roast, and chilled rose-blush Kokum Solkadhi.',
    image: assetUrl('/images/cat-seafood.webp'),
    tilt: '2deg',
  },
  {
    id: 'tandoor-embers',
    day: 'THURSDAY NIGHTS',
    title: 'Ember & Sigri Late Grill',
    category: '450°C Hearth',
    description:
      'Front-row tandoor counter seatings featuring charred Lamb Burrah, Ajwaini Paneer Tikka, and Jamun coolers.',
    image: assetUrl('/images/cat-tandoori.webp'),
    tilt: '-1.3deg',
  },
];

export const EveningMoodsStrip: React.FC = () => {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const loopItems = [...COURTYARD_EVENINGS, ...COURTYARD_EVENINGS];

  return (
    <section className="bg-sandstone py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-brass/35 bg-indigo py-12 text-sandstone shadow-2xl bg-jaali-dark">
          <div className="flex flex-col justify-between gap-4 px-5 sm:px-10 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-brass">
                <Sparkles className="h-3.5 w-3.5" />
                <span>At the Courtyard This Week</span>
              </div>
              <h2 className="mt-2 font-display text-3xl text-sandstone sm:text-4xl">
                Every Evening Has Its Mood
              </h2>
            </div>
            <Link
              to="/reserve"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-khadi transition hover:bg-terracotta/90"
            >
              <span>Reserve for Tonight →</span>
            </Link>
          </div>

          {/* Seamless Endless Horizontal Marquee Strip (pauses cleanly on hover or open card) */}
          <div className="mt-9 overflow-hidden pb-4">
            <div
              className={`flex w-max gap-5 px-5 animate-anganam-marquee ${
                openKey ? 'is-paused' : ''
              }`}
            >
              {loopItems.map((item, idx) => {
                const key = `${item.id}-${idx}`;
                const isActive = openKey === key;
                return (
                  <article
                    key={key}
                    onMouseEnter={() => setOpenKey(key)}
                    onMouseLeave={() => setOpenKey(null)}
                    onClick={() => setOpenKey(isActive ? null : key)}
                    style={{
                      transform: isActive
                        ? 'translateY(-10px) rotate(0deg)'
                        : `rotate(${item.tilt})`,
                    }}
                    className={`w-[248px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 sm:w-[270px] ${
                      isActive
                        ? 'border-brass bg-khadi text-ink shadow-2xl'
                        : 'border-brass/30 bg-rosewood text-sandstone hover:border-brass'
                    }`}
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-brass px-2.5 py-0.5 font-mono text-[9px] font-bold text-indigo">
                        {item.day}
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`font-serif text-base font-bold leading-snug ${
                            isActive ? 'text-ink' : 'text-sandstone'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                            isActive
                              ? 'bg-terracotta text-khadi'
                              : 'border border-brass/40 text-brass'
                          }`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      {isActive && (
                        <div className="mt-3 border-t border-brass/25 pt-2.5 text-xs">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-terracotta">
                            <span>When: {item.day}</span>
                            <span>{item.category}</span>
                          </div>
                          <p className="mt-1.5 leading-relaxed text-muted-ink">
                            {item.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
