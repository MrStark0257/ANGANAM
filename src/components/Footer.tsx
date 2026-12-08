import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import { COURTYARD_HOURS, MENU_CATEGORIES } from '../data/menuData';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-indigo text-sandstone bg-jaali-dark border-t border-brass/30">
      <div className="divider-chhapai opacity-80" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-baseline gap-2">
              <h2 className="font-display text-3xl text-sandstone">ĀNGANAM</h2>
              <span className="font-serif text-lg text-brass">आंगनम्</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
              A pan-Indian heritage courtyard celebrating regional brass thalis, slow-sealed clay
              handi biryanis, live courtyard chaat, coastal seafood, and craft chai rituals.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-brass/30 bg-rosewood px-3 py-1 font-mono text-[11px] text-brass">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Atithi Devo Bhava · The Guest is Divine</span>
            </p>
          </div>

          {/* Culinary Hours */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-brass">Courtyard Hours</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-muted">
              {COURTYARD_HOURS.sessions.map((s) => (
                <li key={s.label} className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <div>
                    <div className="font-medium text-sandstone">{s.label}</div>
                    <div className="font-mono text-xs text-ivory-muted/80">{s.window}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Chapters */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-brass">Menu Chapters</h3>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-ivory-muted">
              {MENU_CATEGORIES.slice(0, 10).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/menu?category=${cat.id}`}
                  className="truncate hover:text-brass transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Location & Experience Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-brass">Visit & Reserve</h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>14 Haveli Courtyard Lane, Heritage Spice Quarter, Jaipur / Bengaluru Flagship</span>
              </li>
              <li className="flex items-center gap-2 font-mono text-xs">
                <Phone className="h-4 w-4 shrink-0 text-terracotta" />
                <span>+91 (000) 248-1900 · Courtyard Desk</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to="/reserve"
                className="rounded-full bg-terracotta px-4 py-2 text-xs font-medium text-khadi hover:bg-terracotta/90 transition"
              >
                Book Floor Plan
              </Link>
              <Link
                to="/thali-builder"
                className="rounded-full border border-brass/40 px-4 py-2 text-xs font-medium text-sandstone hover:bg-brass/15 transition"
              >
                Compose Thali
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-brass/20 pt-6 text-xs text-ivory-muted/80 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} ĀNGANAM Heritage Indian Courtyard Kitchen. All menu prices
            shown are clearly marked <strong className="text-brass">Sample Indicative Prices (₹)</strong> for preview.
          </p>
          <p className="font-mono text-[11px] text-brass/90">
            100% Regional Indian Cuisine · Vegetarian, Non-Vegetarian & Jain-Friendly Options
          </p>
        </div>
      </div>
    </footer>
  );
};
