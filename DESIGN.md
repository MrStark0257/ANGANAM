# Design System — ĀNGANAM (आंगनम्)

## Visual World
Heritage Indian Courtyard Architecture: **Udaipur Sandstone**, **Handloom Khadi**, **Royal Neel Indigo**, **Geru Terracotta**, **Kansa Brass**, and **Kari-Patta Emerald**.

## Color Tokens (`src/index.css` `@theme`)
- `--color-sandstone`: `#F6EFE4` (Primary daylight ground)
- `--color-khadi`: `#FBF7F0` (Elevated paper, dish cards, thali panels)
- `--color-indigo`: `#131B24` (Primary architectural dark surface)
- `--color-rosewood`: `#1D2630` (Elevated dark surface, floor plan container)
- `--color-terracotta`: `#B84226` (Primary interactive accent, CTAs, heat)
- `--color-brass`: `#C88A2B` (Heritage metal border, active selection, katori rims)
- `--color-emerald`: `#2E5A44` (Vegetarian / Jain-friendly indicator on light ground; `#86EFAC` / `emerald-300` on dark ground)
- `--color-ink`: `#1C1917` (Body ink on light)
- `--color-muted-ink`: `#57524C` (Secondary metadata on light)
- `--color-ivory-muted`: `#D5CBB8` (Secondary metadata on dark)

## Typography
- `--font-display`: `Rozha One` (Monumental headings, bilingual Latin + Devanagari hero voice)
- `--font-serif`: `Eczar` (Dish names, regional subheadings, Devanagari labels)
- `--font-sans`: `Satoshi` (UI controls, descriptions, forms, checkout)
- `--font-mono`: `Azeret Mono` (Tabular sample prices, course indices, vessel specs, table coordinates)

## Cultural Motifs & Craft Rules
- Subtle geometric *jaali* lattice CSS background (`bg-jaali-light`, `bg-jaali-dark`) at low opacity.
- Repeating *chhapai* diamond-and-line section dividers (`divider-chhapai`).
- Authentic Indian Veg (green dot-in-square) and Non-Veg (terracotta triangle-in-square) marks via `DietaryMark` (`darkSurface` adaptive).
- Tactile physical metaphors: Rotating Brass Tasting Compass (`HeroTastingCompass`), Dual-Fire Split Lens (`DualHearthCompare`), Interactive Kansa Brass & Banana-Leaf Thali Composer (`ThaliBuilderPage`), and Spatial Courtyard Floor Plan (`ReservePage`).
- Transparent placeholder pricing labeled explicitly as **Sample Price (₹)** across every card, tray, thali, and checkout line.
