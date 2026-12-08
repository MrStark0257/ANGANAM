import React, { useState } from 'react';
import { Box, CalendarCheck, CheckCircle2, Flame, Layers, MapPin, Minus, Plus, Sparkles, Users } from 'lucide-react';
import { COURTYARD_TABLES } from '../data/menuData';
import { useRestaurant } from '../context/restaurantStore';
import { formatSampleInr } from '../lib/utils';
import { CourtyardThreeScene } from '../components/CourtyardThreeScene';

const TIME_SLOTS = [
  '12:00 PM',
  '1:15 PM',
  '2:30 PM',
  '6:30 PM',
  '7:45 PM',
  '9:00 PM',
  '10:15 PM',
];

const OCCASIONS = ['Courtyard Dining', 'Family Thali Feast', 'Anniversary', 'Birthday', 'Business Dinner'];

function buildUpcomingDays() {
  const out: { iso: string; label: string; sub: string }[] = [];
  const base = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    out.push({
      iso: d.toISOString().split('T')[0],
      label:
        i === 0
          ? 'Today'
          : i === 1
            ? 'Tomorrow'
            : d.toLocaleDateString('en-IN', { weekday: 'short' }),
      sub: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    });
  }
  return out;
}

const UPCOMING_DAYS = buildUpcomingDays();

export const ReservePage: React.FC = () => {
  const { cart, sampleSubtotal, savedReservation, setSavedReservation } = useRestaurant();

  const [selectedDate, setSelectedDate] = useState(UPCOMING_DAYS[0].iso);
  const [timeSlot, setTimeSlot] = useState('7:45 PM');
  const [guests, setGuests] = useState(4);
  const [selectedTableId, setSelectedTableId] = useState('jc-2');
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [includePreOrder, setIncludePreOrder] = useState(cart.length > 0);
  const [floorView, setFloorView] = useState<'3d' | '2d'>('3d');
  const [isoAngle, setIsoAngle] = useState<'center' | 'east' | 'west'>('center');
  const [errorMsg, setErrorMsg] = useState('');

  const selectedTable =
    COURTYARD_TABLES.find((t) => t.id === selectedTableId) ?? COURTYARD_TABLES[0];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || phone.trim().length < 7) {
      setErrorMsg('Please provide guest name and a valid phone number.');
      return;
    }
    if (selectedTable.status === 'reserved') {
      setErrorMsg('That table is already booked. Please choose an available table on the floor plan.');
      return;
    }

    setErrorMsg('');
    const preOrderSummary =
      includePreOrder && cart.length > 0
        ? cart.map((c) => `${c.quantity}× ${c.dish.name}`).join(', ')
        : '';

    setSavedReservation({
      bookingRef: `ANG-TBL-${Math.floor(10000 + Math.random() * 90000)}`,
      guestName: guestName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      date: selectedDate,
      timeSlot,
      guests,
      tableCode: selectedTable.code,
      zone: selectedTable.zone,
      occasion,
      dietaryNotes: dietaryNotes.trim(),
      includePreOrder: includePreOrder && cart.length > 0,
      preOrderTotal: includePreOrder ? sampleSubtotal : 0,
      preOrderSummary,
      createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    });
  };

  return (
    <div className="min-h-screen bg-sandstone pb-16">
      <section className="bg-indigo py-12 text-sandstone bg-jaali-dark border-b border-brass/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl text-sandstone sm:text-5xl">
            Courtyard Floor Plan &amp; Table Reservation
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ivory-muted sm:text-base">
            Select your preferred zone and exact table on our architectural courtyard map—from the
            open-air Jharokha lotus basin to front-row seats facing our 450°C clay tandoor.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {savedReservation ? (
          <div className="mx-auto max-w-2xl rounded-3xl border-2 border-brass bg-khadi p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-brass/25 pb-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-9 w-9 text-emerald" />
                <div>
                  <h2 className="font-display text-3xl text-ink">Courtyard Table Confirmed</h2>
                  <p className="font-mono text-xs text-terracotta">
                    Pass #{savedReservation.bookingRef} · Issued {savedReservation.createdAt}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-indigo px-3 py-1 font-mono text-xs font-bold text-brass">
                {savedReservation.tableCode}
              </span>
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl border border-brass/25 bg-sandstone p-5 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-ink">Guest &amp; Party</div>
                <div className="mt-1 font-serif text-lg font-bold text-ink">
                  {savedReservation.guestName} · {savedReservation.guests} Guests
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-ink">Date &amp; Seating</div>
                <div className="mt-1 font-mono text-sm font-semibold text-ink">
                  {savedReservation.date} · {savedReservation.timeSlot}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-ink">Courtyard Zone</div>
                <div className="mt-1 text-sm font-semibold text-ink">
                  {savedReservation.zone} ({savedReservation.tableCode})
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-ink">Occasion</div>
                <div className="mt-1 text-sm font-semibold text-ink">{savedReservation.occasion}</div>
              </div>
            </div>

            {savedReservation.includePreOrder && (
              <div className="mt-4 rounded-2xl border border-emerald/30 bg-emerald/10 p-4 text-xs">
                <div className="font-mono font-semibold text-emerald">
                  Attached Rasoi Pre-Order (Sample Total: {formatSampleInr(savedReservation.preOrderTotal)})
                </div>
                <p className="mt-1 text-ink">{savedReservation.preOrderSummary}</p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-full bg-indigo px-5 py-2.5 text-xs font-semibold text-sandstone"
              >
                Print Courtyard Pass
              </button>
              <button
                type="button"
                onClick={() => setSavedReservation(null)}
                className="rounded-full border border-brass/40 bg-sandstone px-5 py-2.5 text-xs font-semibold text-ink hover:bg-brass/15"
              >
                Modify or Book Another Table
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Interactive Architectural Courtyard SVG Floor Plan */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-brass/35 bg-indigo p-5 text-sandstone shadow-xl sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-sandstone">
                      {floorView === '3d' ? '3D Isometric Courtyard View' : '2D Architectural Floor Plan'}
                    </h2>
                    <p className="text-xs text-ivory-muted">
                      Click any open brass table to inspect its vantage point &amp; assign seating.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-full border border-brass/35 bg-rosewood p-0.5">
                      <button
                        type="button"
                        onClick={() => setFloorView('3d')}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          floorView === '3d' ? 'bg-brass text-indigo' : 'text-ivory-muted hover:text-sandstone'
                        }`}
                      >
                        <Box className="h-3 w-3" /> 3D View
                      </button>
                      <button
                        type="button"
                        onClick={() => setFloorView('2d')}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          floorView === '2d' ? 'bg-brass text-indigo' : 'text-ivory-muted hover:text-sandstone'
                        }`}
                      >
                        <Layers className="h-3 w-3" /> 2D Plan
                      </button>
                    </div>
                  </div>
                </div>

                {/* Angle Controls + Legend */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3 font-mono text-[10px]">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-brass" /> Available
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-terracotta" /> Selected
                    </span>
                    <span className="inline-flex items-center gap-1 text-ivory-muted/70">
                      <span className="h-2.5 w-2.5 rounded-full bg-ivory-muted/30" /> Reserved
                    </span>
                  </div>
                  {floorView === '3d' && (
                    <div className="flex items-center gap-1 font-mono text-[10px]">
                      {(
                        [
                          ['west', 'Verandah Angle'],
                          ['center', 'Center Isometric'],
                          ['east', 'Tandoor Angle'],
                        ] as const
                      ).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setIsoAngle(key)}
                          className={`rounded-full px-2 py-0.5 transition ${
                            isoAngle === key
                              ? 'bg-terracotta text-khadi font-semibold'
                              : 'border border-brass/30 text-ivory-muted hover:border-brass'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Interactive 2D SVG / Real-Time Three.js 3D Floor Stage */}
                <div className="mt-4">
                  {floorView === '3d' ? (
                    <CourtyardThreeScene
                      tables={COURTYARD_TABLES}
                      selectedTableId={selectedTable.id}
                      onSelectTable={setSelectedTableId}
                      isoAngle={isoAngle}
                      onUnsupported={() => setFloorView('2d')}
                    />
                  ) : (
                    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-brass/30 bg-rosewood">
                      <svg
                        viewBox="0 0 100 100"
                        className="h-full w-full"
                        role="img"
                        aria-label="Ānganam Courtyard Floor Plan"
                      >
                        <rect
                          x="4"
                          y="6"
                          width="58"
                          height="52"
                          rx="4"
                          fill="#131B24"
                          fillOpacity="0.6"
                          stroke="#C88A2B"
                          strokeOpacity="0.3"
                          strokeWidth="0.4"
                        />
                        <text x="7" y="12" fill="#C88A2B" fontSize="2.8" fontFamily="monospace">
                          JHAROKHA COURTYARD
                        </text>
                        <circle
                          cx="34"
                          cy="39"
                          r="5.5"
                          fill="#1D3849"
                          stroke="#C88A2B"
                          strokeOpacity="0.6"
                          strokeWidth="0.4"
                        />
                        <circle cx="34" cy="39" r="2.2" fill="#C88A2B" fillOpacity="0.5" />
                        <rect
                          x="66"
                          y="6"
                          width="30"
                          height="49"
                          rx="4"
                          fill="#1E1412"
                          fillOpacity="0.7"
                          stroke="#B84226"
                          strokeOpacity="0.5"
                          strokeWidth="0.4"
                        />
                        <text x="69" y="12" fill="#D96B4B" fontSize="2.7" fontFamily="monospace">
                          RASOI TANDOOR
                        </text>
                        <rect x="89" y="18" width="5" height="32" rx="1.5" fill="#B84226" fillOpacity="0.4" />
                        <text
                          x="92.3"
                          y="43.5"
                          fill="#F6EFE4"
                          fontSize="2.1"
                          fontFamily="monospace"
                          transform="rotate(-90 92.3 43.5)"
                        >
                          450°C HEARTH
                        </text>
                        <rect
                          x="38"
                          y="62"
                          width="58"
                          height="32"
                          rx="4"
                          fill="#131B24"
                          fillOpacity="0.7"
                          stroke="#C88A2B"
                          strokeOpacity="0.3"
                          strokeWidth="0.4"
                        />
                        <text x="41" y="68" fill="#C88A2B" fontSize="2.7" fontFamily="monospace">
                          ROYAL DIWAN BOOTHS
                        </text>
                        <rect
                          x="4"
                          y="62"
                          width="30"
                          height="32"
                          rx="4"
                          fill="#172420"
                          fillOpacity="0.75"
                          stroke="#2E5A44"
                          strokeOpacity="0.6"
                          strokeWidth="0.4"
                        />
                        <text x="6.5" y="92.5" fill="#8FA89B" fontSize="2.4" fontFamily="monospace">
                          VERANDAH CHAUPAL
                        </text>
                      </svg>

                      {COURTYARD_TABLES.map((table) => {
                        const isSelected = table.id === selectedTable.id;
                        const isReserved = table.status === 'reserved';
                        const tooSmall = guests > table.seats;

                        return (
                          <button
                            key={table.id}
                            type="button"
                            disabled={isReserved}
                            onClick={() => setSelectedTableId(table.id)}
                            style={{
                              left: `${table.x}%`,
                              top: `${table.y}%`,
                              transform: 'translate(-50%, -50%)',
                            }}
                            aria-label={`Table ${table.code}, ${table.zone}, seats ${table.seats}, ${table.status}`}
                            className={`absolute flex flex-col items-center justify-center rounded-lg sm:rounded-xl border px-1.5 py-1 sm:px-2.5 sm:py-1.5 text-center transition ${
                              isReserved
                                ? 'cursor-not-allowed border-ivory-muted/20 bg-indigo/60 text-ivory-muted/40'
                                : isSelected
                                  ? 'z-20 scale-110 border-sandstone bg-terracotta text-khadi shadow-xl'
                                  : 'z-10 border-brass/70 bg-indigo/95 text-sandstone hover:scale-105 hover:border-sandstone'
                            }`}
                          >
                            <span className="font-mono text-[10px] font-bold leading-none">
                              {table.code}
                            </span>
                            <span className="mt-0.5 font-mono text-[8px] opacity-85">
                              {table.seats}p{tooSmall && !isReserved ? ' *' : ''}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Selected Table Vantage Preview */}
                <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-brass/30 bg-rosewood p-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-brass">
                      <MapPin className="h-3.5 w-3.5 text-terracotta" />
                      <span>
                        {selectedTable.zone} · Table {selectedTable.code} ({selectedTable.seats}{' '}
                        Seats)
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-sandstone">{selectedTable.vantage}</p>
                    {guests > selectedTable.seats && (
                      <p className="mt-1 font-mono text-[11px] text-brass">
                        Note: Party size ({guests}) exceeds standard {selectedTable.seats} seats—our
                        courtyard host will join adjacent seating on confirmation.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Booking Details Form */}
            <form
              onSubmit={handleBook}
              className="rounded-3xl border border-brass/35 bg-khadi p-6 shadow-lg lg:col-span-5"
            >
              <h2 className="font-serif text-2xl font-bold text-ink">Courtyard Booking Details</h2>

              {/* Date Picker Strip */}
              <div className="mt-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-ink">
                  Select Date
                </span>
                <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-4">
                  {UPCOMING_DAYS.map((day) => (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDate(day.iso)}
                      className={`rounded-xl border px-2 py-2 text-center transition ${
                        selectedDate === day.iso
                          ? 'border-terracotta bg-terracotta text-khadi'
                          : 'border-brass/25 bg-sandstone text-ink hover:border-brass'
                      }`}
                    >
                      <div className="text-[11px] font-bold">{day.label}</div>
                      <div className="font-mono text-[10px] opacity-85">{day.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots */}
              <div className="mt-5">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-ink">
                  Seating Time
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                        timeSlot === slot
                          ? 'bg-indigo text-sandstone font-semibold'
                          : 'border border-brass/30 bg-sandstone text-ink hover:border-brass'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Party Size Stepper & Occasion */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-ink">
                    Guests
                  </span>
                  <div className="mt-1.5 flex items-center justify-between rounded-xl border border-brass/30 bg-sandstone px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="rounded-full p-1 hover:text-terracotta"
                      aria-label="Decrease guest count"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-ink tabular-nums">
                      <Users className="h-4 w-4 text-brass" /> {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(14, g + 1))}
                      className="rounded-full p-1 hover:text-terracotta"
                      aria-label="Increase guest count"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-occasion"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted-ink"
                  >
                    Occasion
                  </label>
                  <select
                    id="res-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-brass/30 bg-sandstone px-3 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Attach Pre-Order Banner */}
              {cart.length > 0 && (
                <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-emerald/40 bg-emerald/10 p-3.5 text-xs">
                  <input
                    type="checkbox"
                    checked={includePreOrder}
                    onChange={(e) => setIncludePreOrder(e.target.checked)}
                    className="mt-0.5 accent-emerald"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald">
                      <Sparkles className="h-3.5 w-3.5" /> Attach Your Rasoi Tray ({cart.length}{' '}
                      dishes · {formatSampleInr(sampleSubtotal)} Sample)
                    </span>
                    <p className="mt-0.5 text-muted-ink">
                      Have your selected thalis &amp; dishes fired fresh right before arrival.
                    </p>
                  </div>
                </label>
              )}

              {/* Guest Info */}
              <div className="mt-5 space-y-3">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-semibold text-ink">
                    Guest Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Meera Iyer"
                    className="mt-1 w-full rounded-xl border border-brass/30 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-phone" className="block text-xs font-semibold text-ink">
                      Mobile Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1 w-full rounded-xl border border-brass/30 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="res-email" className="block text-xs font-semibold text-ink">
                      Email (Optional)
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="meera@example.com"
                      className="mt-1 w-full rounded-xl border border-brass/30 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="res-notes" className="block text-xs font-semibold text-ink">
                    Dietary / Seating Notes
                  </label>
                  <input
                    id="res-notes"
                    type="text"
                    value={dietaryNotes}
                    onChange={(e) => setDietaryNotes(e.target.value)}
                    placeholder="e.g. Jain preparations needed, elderly seating access..."
                    className="mt-1 w-full rounded-xl border border-brass/30 bg-sandstone px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="mt-3 rounded-xl bg-terracotta/15 p-3 text-xs text-terracotta">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-terracotta py-3.5 text-sm font-semibold text-khadi shadow-md transition hover:bg-terracotta/90"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Confirm Table {selectedTable.code} · {timeSlot}</span>
              </button>
              <p className="mt-2 text-center font-mono text-[10px] text-muted-ink">
                <Flame className="inline h-3 w-3 text-terracotta" /> Instant courtyard confirmation
                pass
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
