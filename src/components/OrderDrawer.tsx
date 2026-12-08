import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useRestaurant } from '../context/restaurantStore';
import { formatSampleInr } from '../lib/utils';
import { DietaryMark } from './DietaryMark';

export const OrderDrawer: React.FC = () => {
  const {
    cart,
    totalItems,
    sampleSubtotal,
    orderDrawerOpen,
    setOrderDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useRestaurant();

  return (
    <AnimatePresence>
      {orderDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOrderDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-indigo/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-brass/30 bg-sandstone shadow-2xl"
            aria-label="Courtyard Order Tray"
          >
            <div className="flex items-center justify-between border-b border-brass/25 bg-indigo px-5 py-4 text-sandstone">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-brass" />
                <div>
                  <h2 className="font-serif text-lg font-semibold leading-none">Your Rasoi Tray</h2>
                  <p className="mt-1 font-mono text-[11px] text-ivory-muted">
                    {totalItems} {totalItems === 1 ? 'dish' : 'dishes'} · Sample pricing
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOrderDrawerOpen(false)}
                className="rounded-full p-1.5 text-ivory-muted hover:bg-rosewood hover:text-sandstone"
                aria-label="Close Order Tray"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-t-full rounded-b-lg border border-brass/40 bg-khadi text-brass">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
                    Your Brass Tray is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-ink">
                    Explore regional Indian dishes across 18 categories or compose your own Kansa
                    Brass Thali.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <Link
                      to="/menu"
                      onClick={() => setOrderDrawerOpen(false)}
                      className="rounded-full bg-terracotta px-4 py-2 text-sm font-medium text-khadi"
                    >
                      Browse Grand Menu
                    </Link>
                    <Link
                      to="/thali-builder"
                      onClick={() => setOrderDrawerOpen(false)}
                      className="rounded-full border border-ink/20 bg-khadi px-4 py-2 text-sm font-medium text-ink"
                    >
                      Compose a Thali
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-ink">
                      Selected Dishes
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear Tray
                    </button>
                  </div>

                  {cart.map((item) => (
                    <div
                      key={`${item.dish.id}-${item.spicePreference}-${item.jainRequest}-${item.notes ?? ''}`}
                      className="flex gap-3 rounded-2xl border border-brass/25 bg-khadi p-3 shadow-xs"
                    >
                      <img
                        src={item.dish.image}
                        alt={item.dish.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <DietaryMark type={item.dish.dietary} />
                            <h4 className="truncate font-serif text-sm font-semibold text-ink">
                              {item.dish.name}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeItem(item.dish.id, item.spicePreference, item.jainRequest)
                            }
                            className="text-muted-ink hover:text-terracotta"
                            aria-label={`Remove ${item.dish.name}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-1 flex flex-wrap gap-1.5 font-mono text-[10px] text-muted-ink">
                          <span>{item.dish.region}</span>
                          <span>· {item.spicePreference}</span>
                          {item.jainRequest && (
                            <span className="rounded bg-emerald/10 px-1.5 text-emerald">Jain Prep</span>
                          )}
                        </div>
                        {item.notes && (
                          <p className="mt-1 truncate text-[11px] text-muted-ink">{item.notes}</p>
                        )}

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-brass/30 bg-sandstone">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.dish.id, item.spicePreference, item.jainRequest, -1)
                              }
                              className="p-1.5 text-ink hover:text-terracotta"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 font-mono text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.dish.id, item.spicePreference, item.jainRequest, 1)
                              }
                              className="p-1.5 text-ink hover:text-terracotta"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <div className="font-mono text-sm font-semibold text-ink tabular-nums">
                              {formatSampleInr(item.dish.samplePrice * item.quantity)}
                            </div>
                            <div className="font-mono text-[10px] text-muted-ink">Sample price</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-brass/25 bg-khadi p-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-ink">Estimated Sample Subtotal</span>
                  <span className="font-mono text-xl font-bold text-ink tabular-nums">
                    {formatSampleInr(sampleSubtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-muted-ink">
                  Sample indicative pricing for preview; taxes calculated at checkout.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    to="/reserve"
                    onClick={() => setOrderDrawerOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-indigo bg-sandstone px-3 py-2.5 text-xs font-semibold text-indigo transition hover:bg-indigo hover:text-sandstone"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" />
                    <span>Pre-Order w/ Table</span>
                  </Link>
                  <Link
                    to="/order"
                    onClick={() => setOrderDrawerOpen(false)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta px-3 py-2.5 text-xs font-semibold text-khadi transition hover:bg-terracotta/90"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
