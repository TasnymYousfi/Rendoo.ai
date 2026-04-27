# Rendoo Clone — Activity Discovery Page

A pixel-accurate recreation and UX-improved version of the **Rendoo.ai** homepage, built with Next.js 14, React, and Tailwind CSS.

---

## Selected Page

**Homepage / Activity Exploration Page**

This is the most critical page of the product — it is the first thing users see, carries the entire value proposition, and drives all key user actions (search, filter, join, create). Recreating it with improvements directly impacts retention and conversion.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js | 14.2 | App Router, SSR/CSR |
| React | 18 | UI components |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| Lucide React | 0.378 | Icon system |
| Framer Motion | 11 | Animations (ready to extend) |

---

## Project Structure

```
/app
  layout.tsx        — Root layout, metadata, font
  page.tsx          — Main homepage (wires all state)
  globals.css       — Tailwind base + custom utilities

/components
  Navbar.tsx        — Sticky header with mobile menu
  HeroSection.tsx   — Welcome banner with background
  StatsSection.tsx  — 3-stat highlights row
  LocationBar.tsx   — Clickable location bar
  LocationModal.tsx — City picker modal
  DateSelector.tsx  — Horizontal scrollable date picker
  SmartSearchBar.tsx — ⭐ IMPROVED: debounced search + autocomplete
  CategoryFilter.tsx — ⭐ IMPROVED: multi-select category pills
  ActivityCard.tsx  — Activity card with occupancy bar
  ActivityGrid.tsx  — Responsive grid + empty state
  CTASection.tsx    — Create/invite CTA block

/data
  activities.ts     — 12 mock activities
  categories.ts     — 10 sport categories

/lib
  utils.ts          — cn(), generateDates(), debounce()
```

---

## Key Improvement: Smart Search + Multi-Select Filters

### UX Problems Identified in the Original

1. **No search feedback** — The search bar in the hero had no live results or suggestions. Users had to submit blindly.
2. **Single-category filter** — Categories worked as radio buttons (one at a time). Users who enjoy both football and padel couldn't combine filters.
3. **No empty state** — When no activities matched, the page went visually blank.
4. **No occupancy signal** — Cards showed participants but gave no urgency cue for nearly-full sessions.

### What Was Improved

#### 1. Debounced Search with Autocomplete Suggestions (280ms)
- As users type, the input queries activity titles, tags, and categories in real-time.
- Results appear in a styled dropdown with **bolded matching text** for scannability.
- When the input is empty, **trending searches** are shown to seed discovery.
- Clicking outside closes the dropdown cleanly.
- **Why it adds value:** Reduces friction. Users don't need to know the exact name — partial matches and tag hints guide them to relevant activities faster.

#### 2. Multi-Select Category Filters
- Categories work as toggle pills — multiple can be active simultaneously.
- Active categories show a ✓ checkmark badge and scale up slightly.
- A "clear all" shortcut appears when 2+ categories are selected.
- The "Toutes" pill resets all filters.
- **Why it adds value:** Real users have cross-sport interests. Forcing a single category is a conversion killer for people who browse broadly.

#### 3. Occupancy Progress Bar on Cards
- Each card shows a color-coded fill bar (green → amber → red) and "X places restantes".
- Spots ≤ 2 are highlighted in red to create urgency.
- **Why it adds value:** Social proof + urgency = more conversions. Users act faster when they see scarcity.

#### 4. Improved Empty State
- When no activities match the current filters/search, a friendly illustration and clear message are shown instead of a blank grid.

---

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

---

## Product Thinking

### Why the Homepage?

The homepage is the **highest-leverage page** to improve. It is the entry point for:
- New users forming their first impression
- Returning users who need fast activity discovery
- Users on mobile (majority in Tunisia) who need efficient filtering

Even a 10% improvement in click-through-to-activity directly compounds into more sign-ups.

### Design Decisions

- **Sticky navbar** — users scroll down to browse; nav must always be accessible.
- **Horizontal date scroll** — matches the original UX pattern; avoids a calendar modal for a quick daily browse.
- **Card occupancy bar** — a subtle signal that converts without feeling pushy (no countdown timers).
- **Tailwind utility classes** — zero CSS files to maintain; easy to hand off.

---

## Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

The project uses only static + client-side rendering — no database or environment variables required. Zero-config Vercel deployment.

---

## Author

Built as a product assignment for Rendoo.ai — by [Tasnym].
