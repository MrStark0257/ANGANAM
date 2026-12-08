import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, UtensilsCrossed, X, CalendarCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getCourtyardLiveStatus } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';

const NAV_LINKS = [
  { to: '/', label: 'Courtyard' },
  { to: '/menu', label: 'Grand Menu' },
  { to: '/thali-builder', label: 'Thali Composer' },
  { to: '/heritage', label: 'Spices & Heritage' },
  { to: '/order', label: 'Online Order' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, setOrderDrawerOpen } = useRestaurant();
  const status = getCourtyardLiveStatus();

  return (
    <header className="sticky top-0 z-40 border-b border-brass/25 bg-sandstone/95 backdrop-blur-md">
      {/* Subtle architectural status ribbon */}
      <div className="bg-indigo text-sandstone border-b border-brass/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono tracking-wide">
            <span
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-brass'
              }`}
            />
            <span>{status.label}</span>
            <span className="hidden text-ivory-muted/70 md:inline">
              · {status.session}
            </span>
          </div>
          <div className="hidden items-center gap-4 font-mono text-ivory-muted/85 sm:flex">
            <span>All 12+ Indian Regions · 18 Culinary Chapters</span>
            <span className="text-brass">अतिथि देवो भव</span>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2 sm:gap-3 focus-visible:outline-brass"
          aria-label="Ānganam Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-t-full rounded-b-md border border-brass/50 bg-indigo text-brass shadow-sm transition-transform group-hover:-translate-y-0.5 sm:h-10 sm:w-10">
            <svg viewBox="0 0 32 32" className="h-5 w-5 sm:h-6 sm:w-6 fill-none" aria-hidden="true">
              <path
                d="M6 27V15C6 9.5 10.5 5 16 5C21.5 5 26 9.5 26 15V27"
                stroke="#C88A2B"
                strokeWidth="1.75"
              />
              <circle cx="16" cy="18" r="3" fill="#B84226" />
              <path d="M16 11.5C17.2 13.5 17.6 15 16 16.2C14.4 15 14.8 13.5 16 11.5Z" fill="#C88A2B" />
            </svg>
          </span>
          <div className="min-w-0 leading-tight">
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="font-display text-xl tracking-tight text-ink sm:text-2xl">
                ĀNGANAM
              </span>
              <span className="font-serif text-xs text-terracotta sm:text-sm">आंगनम्</span>
            </div>
            <p className="truncate font-mono text-[9px] uppercase tracking-[0.11em] text-muted-ink sm:text-[10px] sm:tracking-[0.18em]">
              Courtyard of Indian Kitchens
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo text-sandstone'
                    : 'text-ink/80 hover:bg-brass/15 hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOrderDrawerOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full border border-ink/15 bg-khadi px-3.5 py-2 text-sm font-medium text-ink transition hover:border-brass hover:bg-brass/10"
            aria-label={`Open Order Tray (${totalItems} items)`}
          >
            <ShoppingBag className="h-4 w-4 text-terracotta" />
            <span className="hidden sm:inline">Tray</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1.5 font-mono text-[11px] font-semibold text-khadi tabular-nums">
              {totalItems}
            </span>
          </button>

          <Link
            to="/reserve"
            className="hidden items-center gap-2 rounded-full bg-terracotta px-4 py-2 text-sm font-medium text-khadi shadow-sm transition hover:bg-terracotta/90 sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Reserve Table</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-khadi text-ink lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-brass/20 bg-khadi lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium ${
                      isActive ? 'bg-indigo text-sandstone' : 'text-ink hover:bg-brass/10'
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <UtensilsCrossed className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}
              <Link
                to="/reserve"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-terracotta px-4 py-3 text-base font-medium text-khadi"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Reserve Courtyard Table</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
