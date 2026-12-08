<div align="center">

<img src="public/favicon.svg" alt="ĀNGANAM Crest" width="64" height="64" />

# ĀNGANAM · आंगनम्

**Heritage Indian Courtyard Kitchen & Pan-Indian Regional Rasoi**

[![Live Demo](https://img.shields.io/badge/Live%20Website-Explore%20ĀNGANAM-B84226?style=for-the-badge)](https://mrstark0257.github.io/ANGANAM/)
[![React](https://img.shields.io/badge/React-19.3-131B24?style=for-the-badge&logo=react&logoColor=C88A2B)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-131B24?style=for-the-badge&logo=typescript&logoColor=C88A2B)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL%203D-131B24?style=for-the-badge&logo=threedotjs&logoColor=C88A2B)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-131B24?style=for-the-badge&logo=tailwindcss&logoColor=C88A2B)](https://tailwindcss.com/)

### [Live Website · `https://mrstark0257.github.io/ANGANAM/`](https://mrstark0257.github.io/ANGANAM/)

</div>

---

## Overview

**ĀNGANAM (आंगनम्)** reimagines the Indian fine-dining experience around an architectural courtyard (*aangan*), uniting culinary traditions from **12 Indian regions** and **18 complete menu chapters** inside a bespoke heritage visual language paired with interactive 3D and motion craft.

Rather than relying on generic templates or single-region menus, Ānganam showcases **144 curated regional dishes**, custom **Kansa brass & banana-leaf thali assembly**, dietary & spice transparency (`Veg`, `Non-Veg`, `Vegan`, `Jain`, `Gluten-Free`, `Nut-Free`), and a **real-time Three.js 3D architectural floor plan** for reserving courtyard seating.

> **Pricing Note:** All menu figures across the application are presented transparently as **Sample Indicative Prices (₹)**.

---

## Visual Showcase

<div align="center">

### Architectural Hero · Interactive Polar Brass Dial & Floating Whole Spices

<img src="docs/screenshots/hero-tasting-compass.png" alt="ĀNGANAM Hero with interactive Polar Brass Tasting Dial and floating spice burst" width="100%" />

</div>

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Scroll-Driven 3D Page-Turning Rasoi Granth</strong>
      <br /><br />
      <img src="docs/screenshots/rasoi-granth-open.png" alt="Scroll-driven 3D page-turning menu book showing regional ledger spreads" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>Interactive Three.js WebGL 3D Courtyard Map</strong>
      <br /><br />
      <img src="docs/screenshots/courtyard-threejs.png" alt="Real-time WebGL Three.js isometric Indian courtyard table selector" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>Interactive Kansa Brass & Banana-Leaf Thali Composer</strong>
      <br /><br />
      <img src="docs/screenshots/thali-composer-brass.png" alt="Custom 6-course Indian Thali builder on hand-beaten Kansa brass" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>Kinetic Beverage Reel & SVG Spring-Spline Ribbon</strong>
      <br /><br />
      <img src="docs/screenshots/beverage-jelly-reel.png" alt="Chilled coolers tilt reel with pointer-reactive SVG marquee ribbon" width="100%" />
    </td>
  </tr>
</table>

<div align="center">

### Tilted Courtyard Evenings Marquee

<img src="docs/screenshots/evening-moods-marquee.png" alt="Seamless GPU-accelerated marquee showcasing Courtyard evening experiences" width="100%" />

</div>

---

## Key Experience Highlights

- **Interactive Polar Brass Hero & 3D Spice Burst** — Pointer-drag rotatable orbital dining showcase with magnetic `45°` snaps, upright dish satellites, tap-to-erupt SVG whole Indian spices (*star anise, saffron, Kashmiri chilli, cardamom, curry leaf, clove, cashew, cinnamon*), progressive `image.decode()` transitions, and an offscreen pre-blurred `<canvas>` ember layer.
- **Scroll-Driven 3D Rasoi Granth (`320vh`)** — Sticky `requestAnimationFrame`-interpolated hardcover menu book with synchronized cover-to-spread centering, cubic-eased double-sided leaf turns (`0°` to `-180°`), paper-fold shadows, chapter jump pills, and a crisp mobile single-page reader.
- **Three.js 3D Courtyard Table Reservation (`/reserve`)** — Orbitable WebGL architectural courtyard featuring sandstone *jharokha* pillars, flickering lotus-basin *diya* light, a glowing `450°C` clay tandoor pit, preset camera angles, raycasted table selection, and a synced 2D schematic fallback.
- **Comprehensive 144-Dish Pan-Indian Menu (`/menu`)** — Searchable, multi-filter culinary index across **18 categories** with instant Veg / Non-Veg / Vegan / Jain / Gluten-Free / Nut-Free toggles, spice heat scale (`0–4`), authentic vessel origins (*Kansa, Mitti Tandoor, Copper Handi, Cast-Iron Tawa*), allergens, and pairings.
- **Custom 6-Course Thali Builder (`/thali-builder`)** — Compose platters across **Farsan/Starter, Primary Curry, Second Regional Curry, Heirloom Dal/Sambhar, Breads & Rice, and Mithai/Drink** on either **Kansa Brass** or **Banana Leaf** with animated katori swaps.
- **Online Order & Persistent Rasoi Tray (`/order`)** — Slide-over cart drawer backed by `localStorage`, quantity controls, thali notes, and courtyard delivery/pickup/dine-in scheduling.
- **Kinetic Micro-Interactions & Performance Guards** — Pointer-reactive SVG spline ribbon (`JellyRibbon`), velocity-tilted cooler cards (`BeverageTiltReel`), idle auto-sweeping Dum-vs-Steam comparison (`DualHearthCompare`), mobile viewport-focus dining strips, `IntersectionObserver` pause outside the viewport, and `prefers-reduced-motion` support.

---

## Culinary Coverage

| Scope | Highlights Included |
| :--- | :--- |
| **12 Regional Traditions** | North Indian & Awadh · South Indian & Chettinad · Gujarati & Kathiyawadi · Rajasthani & Marwar · Punjabi · Maharashtrian & Konkan · Bengali · Hyderabadi Deccan · Kashmiri Wazwan · Goan Coastline · Kerala & Malabar · Bihar, Odisha, Assam, Mangalore & Parsi |
| **18 Menu Chapters** | Breakfast & Snacks · Starters & Appetizers · Street Food & Chaat · South Indian · North Indian · Gujarati & Regional Thalis · Veg Main Course · Non-Veg Main Course · Dal & Curry · Paneer Specialties · Biryani & Pulao · Indian Breads & Rotis · Rice Dishes · Tandoori Dishes · Seafood Specialties · Indian Sweets & Desserts · Beverages, Lassi & Chai · Regional & Festival Specials |

---

## Pages & Architecture

| Route | View | Highlight |
| :---: | :--- | :--- |
| `/` | **Courtyard Flagship** | Polar Brass Hero, Expandable Dining Strips, 3D Rasoi Granth, Dum vs Steam Hearth, Beverage Tilt Reel, Regional Atlas, Evening Moods |
| `/menu` | **Grand Menu Index** | Full 144-dish searchable directory + interactive Granth book mode & multi-diet filters |
| `/thali-builder` | **Thali Composer** | Radial 6-katori custom platter studio with Kansa Brass / Banana Leaf switcher |
| `/heritage` | **Spices & Heritage** | Traditional cooking vessels guide & regional Indian *Utsav* festival calendar |
| `/order` | **Online Ordering** | Courtyard Tray summary, accompaniments, delivery / pickup / dine-in checkout flow |
| `/reserve` | **Courtyard Reservation** | Live Three.js 3D courtyard floor plan + interactive booking form |

---

## Visual System & Tech Stack

- **Heritage Color Palette:** Udaipur Sandstone (`#F6EFE4`), Handloom Khadi (`#FBF7F0`), Royal Neel Indigo (`#131B24`), Geru Terracotta (`#B84226`), Kansa Brass (`#C88A2B`), Kari-Patta Emerald (`#2E5A44`)
- **Typography:** `Rozha One` (Display & Devanagari) · `Eczar` (Editorial Serif) · `Satoshi` (UI Sans) · `Azeret Mono` (Tabular Specs & Sample Pricing)
- **Core Stack:** React `19` · TypeScript · Vite `8` · Tailwind CSS `v4` · Three.js (`WebGL`) · Framer Motion · React Router DOM · Lucide Icons

---

<div align="center">

Built for **ĀNGANAM (आंगनम्)** · *Atithi Devo Bhava (अतिथि देवो भव)*

**[Open Live Website ↗](https://mrstark0257.github.io/ANGANAM/)**

</div>
