import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  Utensils,
} from 'lucide-react';
import { ORDER_ADDONS } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { assetUrl, formatSampleInr } from '../lib/utils';
import type { DishItem } from '../types/menu';
import { DietaryMark } from '../components/DietaryMark';

type OrderMode = 'delivery' | 'pickup' | 'dine-in';

export const OrderPage: React.FC = () => {
  const { cart, sampleSubtotal, addToCart, updateQuantity, removeItem, clearCart } = useRestaurant();

  const [mode, setMode] = useState<OrderMode>('delivery');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderRef: string;
    mode: OrderMode;
    total: number;
    eta: string;
    itemsCount: number;
  } | null>(null);

  const gstEstimate = Math.round(sampleSubtotal * 0.05);
  const packagingFee = mode === 'delivery' && sampleSubtotal > 0 ? 45 : 0;
  const grandTotal = sampleSubtotal + gstEstimate + packagingFee;

  const handleAddAddon = (addon: (typeof ORDER_ADDONS)[number]) => {
    const addonDish: DishItem = {
      id: addon.id,
      name: addon.name,
      category: 'regional-festival-specials',
      region: 'North Indian',
      dietary: 'veg',
      tags: ['veg', 'jain'],
      spiceLevel: 1,
      samplePrice: addon.samplePrice,
      description: 'Courtyard accompaniment add-on.',
      ingredients: ['Freshly prepared accompaniment'],
      cookingVessel: 'Courtyard Pantry',
      allergens: [],
      pairingSuggestion: 'Pairs with any thali or main',
      image: assetUrl('/images/cat-chaat.webp'),
    };
    addToCart(addonDish, 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setErrorMsg('Add at least one dish to your Rasoi Tray before placing an order.');
      return;
    }
    if (!guestName.trim() || phone.trim().length < 7) {
      setErrorMsg('Please enter your name and a valid contact number.');
      return;
    }
    if (mode === 'delivery' && !address.trim()) {
      setErrorMsg('Please enter your delivery address for doorstep dispatch.');
      return;
    }

    setErrorMsg('');
    const itemsCount = cart.reduce((s, i) => s + i.quantity, 0);
    setConfirmedOrder({
      orderRef: `ANG-ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      mode,
      total: grandTotal,
      eta: mode === 'delivery' ? '35–45 mins' : '20–25 mins',
      itemsCount,
    });
    clearCart();
  };

  return (
    <div className="min-h-screen bg-sandstone pb-16">
      <section className="bg-indigo py-12 text-sandstone bg-jaali-dark border-b border-brass/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl text-sandstone sm:text-5xl">
            Courtyard Online Ordering
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ivory-muted sm:text-base">
            Order fresh regional dishes for doorstep delivery, courtyard pickup, or pre-order ahead
            of your table booking. All amounts reflect clearly marked Sample Indicative Pricing (₹).
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {confirmedOrder ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-brass/40 bg-khadi p-8 shadow-xl">
            <div className="flex items-center gap-3 text-emerald">
              <CheckCircle2 className="h-8 w-8 shrink-0" />
              <div>
                <h2 className="font-display text-3xl text-ink">
                  Rasoi Order Ticket Received
                </h2>
                <p className="font-mono text-xs text-muted-ink">
                  Order Ref: {confirmedOrder.orderRef} · Sample Simulation Mode
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 rounded-2xl border border-brass/25 bg-sandstone p-5 sm:grid-cols-3">
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-ink">Fulfillment</div>
                <div className="mt-1 font-semibold capitalize text-ink">{confirmedOrder.mode}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-ink">Estimated Time</div>
                <div className="mt-1 inline-flex items-center gap-1 font-mono font-semibold text-terracotta">
                  <Clock className="h-3.5 w-3.5" /> {confirmedOrder.eta}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-ink">Sample Total</div>
                <div className="mt-1 font-mono text-lg font-bold text-ink tabular-nums">
                  {formatSampleInr(confirmedOrder.total)}
                </div>
              </div>
            </div>

            {/* Simulated Kitchen Progress */}
            <div className="mt-6">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-ink">
                Live Courtyard Kitchen Tracker
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center text-xs">
                {['Ticket Logged', 'Spices Tempered', 'Packing in Brass/Eco', 'Ready'].map(
                  (stage, i) => (
                    <div
                      key={stage}
                      className={`rounded-xl border p-2.5 font-medium ${
                        i <= 1
                          ? 'border-emerald bg-emerald/15 text-emerald'
                          : 'border-brass/25 bg-sandstone text-muted-ink'
                      }`}
                    >
                      {stage}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-khadi"
              >
                Browse More Dishes
              </Link>
              <Link
                to="/reserve"
                className="rounded-full border border-indigo px-5 py-2.5 text-sm font-semibold text-indigo"
              >
                Reserve a Table Too
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Cart & Add-ons */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-brass/30 bg-khadi p-6">
                <div className="flex items-center justify-between border-b border-brass/20 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    Your Selected Dishes ({cart.reduce((s, i) => s + i.quantity, 0)})
                  </h2>
                  {cart.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Empty Tray
                    </button>
                  )}
                </div>

                {cart.length === 0 ? (
                  <div className="py-10 text-center">
                    <ShoppingBag className="mx-auto h-10 w-10 text-brass" />
                    <h3 className="mt-3 font-serif text-xl font-bold text-ink">
                      Nothing in your tray yet
                    </h3>
                    <p className="mt-1 text-sm text-muted-ink">
                      Add regional specialties from our 18-chapter menu or compose a custom brass
                      thali.
                    </p>
                    <div className="mt-5 flex justify-center gap-3">
                      <Link
                        to="/menu"
                        className="rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-khadi"
                      >
                        Browse Menu
                      </Link>
                      <Link
                        to="/thali-builder"
                        className="rounded-full border border-ink/20 bg-sandstone px-5 py-2.5 text-xs font-semibold text-ink"
                      >
                        Build a Thali
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {cart.map((item) => (
                      <div
                        key={`${item.dish.id}-${item.spicePreference}-${item.jainRequest}-${item.notes ?? ''}`}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brass/25 bg-sandstone p-3.5"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <img
                            src={item.dish.image}
                            alt={item.dish.name}
                            className="h-14 w-14 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <DietaryMark type={item.dish.dietary} />
                              <h3 className="truncate font-serif text-sm font-bold text-ink">
                                {item.dish.name}
                              </h3>
                            </div>
                            <p className="mt-0.5 font-mono text-[11px] text-muted-ink">
                              {item.dish.region} · {item.spicePreference}
                              {item.jainRequest ? ' · Jain Prep' : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="inline-flex items-center rounded-full border border-brass/35 bg-khadi">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.dish.id, item.spicePreference, item.jainRequest, -1)
                              }
                              className="p-1.5 hover:text-terracotta"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-2.5 font-mono text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.dish.id, item.spicePreference, item.jainRequest, 1)
                              }
                              className="p-1.5 hover:text-terracotta"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="w-20 text-right font-mono text-sm font-bold text-ink tabular-nums">
                            {formatSampleInr(item.dish.samplePrice * item.quantity)}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              removeItem(item.dish.id, item.spicePreference, item.jainRequest)
                            }
                            className="text-muted-ink hover:text-terracotta"
                            aria-label={`Remove ${item.dish.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pantry Accompaniment Add-ons */}
              <div className="rounded-3xl border border-brass/30 bg-khadi p-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-brass" />
                  <h2 className="font-serif text-lg font-bold text-ink">
                    Courtyard Accompaniments &amp; Chutneys
                  </h2>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {ORDER_ADDONS.map((addon) => (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => handleAddAddon(addon)}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-brass/25 bg-sandstone p-3 text-left transition hover:border-brass"
                    >
                      <div>
                        <div className="text-xs font-semibold text-ink">{addon.name}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-terracotta tabular-nums">
                          {formatSampleInr(addon.samplePrice)} Sample
                        </div>
                      </div>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo text-sandstone">
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Checkout Form & Sample Summary */}
            <form
              onSubmit={handleSubmit}
              className="h-fit rounded-3xl border border-brass/35 bg-khadi p-6 shadow-lg lg:col-span-5"
            >
              <h2 className="font-serif text-2xl font-bold text-ink">Order Fulfillment</h2>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {(
                  [
                    ['delivery', 'Delivery', Truck],
                    ['pickup', 'Pickup', Store],
                    ['dine-in', 'Table Pre-Order', Utensils],
                  ] as const
                ).map(([key, label, Icon]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold transition ${
                      mode === key
                        ? 'border-terracotta bg-terracotta text-khadi'
                        : 'border-brass/30 bg-sandstone text-ink hover:border-brass'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="ord-name" className="block text-xs font-semibold text-ink">
                    Guest Name *
                  </label>
                  <input
                    id="ord-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="mt-1.5 w-full rounded-xl border border-brass/35 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="ord-phone" className="block text-xs font-semibold text-ink">
                    Phone Number *
                  </label>
                  <input
                    id="ord-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-brass/35 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                  />
                </div>

                {mode === 'delivery' && (
                  <div>
                    <label htmlFor="ord-address" className="block text-xs font-semibold text-ink">
                      Delivery Address *
                    </label>
                    <textarea
                      id="ord-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Apartment, Courtyard Lane, Landmark..."
                      className="mt-1.5 w-full rounded-xl border border-brass/35 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="ord-notes" className="block text-xs font-semibold text-ink">
                    Kitchen / Spice Instructions
                  </label>
                  <input
                    id="ord-notes"
                    type="text"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="e.g. Less oil, extra mint chutney, no onion..."
                    className="mt-1.5 w-full rounded-xl border border-brass/35 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                  />
                </div>
              </div>

              {/* Sample Bill Breakdown */}
              <div className="mt-6 space-y-2 border-t border-brass/25 pt-4 text-sm">
                <div className="flex justify-between text-muted-ink">
                  <span>Sample Dishes Subtotal</span>
                  <span className="font-mono tabular-nums">{formatSampleInr(sampleSubtotal)}</span>
                </div>
                {packagingFee > 0 && (
                  <div className="flex justify-between text-muted-ink">
                    <span>Eco-Brass Packaging &amp; Dispatch (Sample)</span>
                    <span className="font-mono tabular-nums">{formatSampleInr(packagingFee)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-ink">
                  <span>Indicative GST (5% Sample)</span>
                  <span className="font-mono tabular-nums">{formatSampleInr(gstEstimate)}</span>
                </div>
                <div className="flex justify-between border-t border-brass/25 pt-3 text-base font-bold text-ink">
                  <span>Estimated Sample Total</span>
                  <span className="font-mono text-xl text-terracotta tabular-nums">
                    {formatSampleInr(grandTotal)}
                  </span>
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="mt-3 rounded-xl bg-terracotta/15 p-3 text-xs text-terracotta">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-terracotta py-3.5 text-sm font-semibold text-khadi shadow-md transition hover:bg-terracotta/90"
              >
                Place Sample Order · {formatSampleInr(grandTotal)}
              </button>

              <p className="mt-2.5 text-center font-mono text-[10px] text-muted-ink">
                Interactive client-side order simulation · No real payment charged
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
