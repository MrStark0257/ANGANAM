import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { assetUrl } from '../lib/utils';

const COURTYARD_STRIPS = [
  {
    id: 'kansa-thali',
    title: 'Kansa Brass Thalis',
    hindi: 'कांस्य थाली',
    region: 'Gujarat & Rajasthan',
    caption: 'Hand-beaten bronze platters uniting sweet, sour, fiery, and earthen courses.',
    image: assetUrl('/images/cat-thalis.webp'),
    category: 'gujarati-regional-thalis',
  },
  {
    id: 'mitti-tandoor',
    title: '450°C Clay Tandoor',
    hindi: 'मिट्टी का तंदूर',
    region: 'Punjab & Old Delhi',
    caption: 'Glowing charcoal skewers charring Ajwaini Paneer Tikka and Tandoori Murgh.',
    image: assetUrl('/images/cat-tandoori.webp'),
    category: 'tandoori-dishes',
  },
  {
    id: 'parda-biryani',
    title: 'Dough-Sealed Dum Handi',
    hindi: 'दम बिरयानी',
    region: 'Hyderabad & Lucknow',
    caption: 'Aged saffron basmati steamed beneath golden wheat parda crusts.',
    image: assetUrl('/images/cat-biryani.webp'),
    category: 'biryani-and-pulao',
  },
  {
    id: 'banana-leaf',
    title: 'Banana Leaf Tiffin',
    hindi: 'दक्षिण व्यंजन',
    region: 'Tamil Nadu & Karnataka',
    caption: 'Crisp ghee-roast Masala Dosa, Medu Vada, and brass davara Filter Kaapi.',
    image: assetUrl('/images/cat-south-indian.webp'),
    category: 'south-indian',
  },
  {
    id: 'live-chaat',
    title: 'Courtyard Chaat Bar',
    hindi: 'चाट व गली स्वाद',
    region: 'Banaras · Mumbai · Delhi',
    caption: 'Crisp golgappas, ruby pomegranate Raj Kachori, and chilled mint-tamarind pani.',
    image: assetUrl('/images/cat-chaat.webp'),
    category: 'street-food-chaat',
  },
  {
    id: 'coastal-catch',
    title: 'Smoked Coastal Seafood',
    hindi: 'तटीय समुद्री रसोई',
    region: 'Kerala · Goa · Bengal',
    caption: 'Plantain-wrapped Karimeen Pollichathu and tangy coconut-kokum curries.',
    image: assetUrl('/images/cat-seafood.webp'),
    category: 'seafood-specialties',
  },
  {
    id: 'halwai-mithai',
    title: 'Royal Halwai Mithai',
    hindi: 'मिष्ठान्न कला',
    region: 'Bengal & Jaipur',
    caption: 'Warm saffron Gulab Jamun, Kesar Rasmalai, Jalebi-Rabri, and Mishti Doi.',
    image: assetUrl('/images/cat-sweets.webp'),
    category: 'sweets-desserts',
  },
  {
    id: 'chai-kulhad',
    title: 'Kulhad Chai & Sharbats',
    hindi: 'कुल्हड़ चाय व शर्बत',
    region: 'Assam · Kashmir · Konkan',
    caption: 'Earthen-cup masala chai, Kashmiri saffron kahwa, mango lassi, and pink solkadhi.',
    image: assetUrl('/images/cat-beverages.webp'),
    category: 'beverages-chai-mocktails',
  },
];

export const DiningStripsSection: React.FC = () => {
  const [activeId, setActiveId] = useState(COURTYARD_STRIPS[0].id);
  const stripRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tapLockScrollY = useRef<number | null>(null);

  // Mobile scroll-vs-tap arbitration matching reference PSEUDOCODE.md
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth >= 1024) return;

      // If user tapped a strip, keep scroll-opening disabled until scrolled ~1/3 screen away
      if (tapLockScrollY.current !== null) {
        if (Math.abs(window.scrollY - tapLockScrollY.current) < window.innerHeight * 0.34) {
          return;
        }
        tapLockScrollY.current = null;
      }

      const targetLine = window.innerHeight * 0.55;
      for (let i = 0; i < COURTYARD_STRIPS.length; i++) {
        const el = stripRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetLine && rect.bottom >= targetLine) {
          setActiveId(COURTYARD_STRIPS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTap = (id: string) => {
    if (window.innerWidth < 1024) {
      tapLockScrollY.current = window.scrollY;
    }
    setActiveId(id);
  };

  return (
    <section className="bg-sandstone py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              Dining Across the Courtyard
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-ink sm:text-base">
              Hover on desktop or scroll/tap on mobile to step inside each kitchen station.
            </p>
          </div>
          <Link
            to="/heritage"
            className="text-xs font-semibold text-terracotta hover:underline sm:text-sm"
          >
            Inspect vessels &amp; cooking craft →
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-2.5 lg:h-[460px] lg:flex-row">
          {COURTYARD_STRIPS.map((strip, idx) => {
            const isOpen = strip.id === activeId;
            return (
              <div
                key={strip.id}
                ref={(el) => {
                  stripRefs.current[idx] = el;
                }}
                onMouseEnter={() => setActiveId(strip.id)}
                onClick={() => handleTap(strip.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleTap(strip.id);
                  }
                }}
                aria-expanded={isOpen}
                className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-brass/35 bg-indigo transition-all duration-500 ease-out ${
                  isOpen
                    ? 'h-[280px] lg:h-full lg:flex-[3.8]'
                    : 'h-[66px] lg:h-full lg:flex-[0.65] hover:border-brass'
                }`}
              >
                <img
                  src={strip.image}
                  alt={strip.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    isOpen ? 'scale-100 brightness-90' : 'scale-110 brightness-50'
                  }`}
                />

                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isOpen
                      ? 'bg-gradient-to-t from-indigo via-indigo/35 to-transparent'
                      : 'bg-indigo/55'
                  }`}
                />

                {!isOpen && (
                  <div className="absolute inset-0 flex items-center justify-between px-5 lg:flex-col lg:justify-end lg:py-6">
                    <span className="font-mono text-xs font-semibold tracking-wider text-sandstone lg:[writing-mode:vertical-rl] lg:rotate-180">
                      {strip.title}
                    </span>
                    <span className="font-serif text-xs text-brass lg:mt-2">{strip.hindi}</span>
                  </div>
                )}

                {isOpen && (
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-sandstone">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-brass">
                      <span>{strip.region}</span>
                      <span>·</span>
                      <span className="font-serif text-sm">{strip.hindi}</span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl text-sandstone sm:text-3xl">
                      {strip.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-ivory-muted sm:text-sm">
                      {strip.caption}
                    </p>
                    <Link
                      to={`/menu?category=${strip.category}`}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-khadi shadow transition hover:bg-terracotta/90"
                    >
                      <span>Explore Chapter</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
