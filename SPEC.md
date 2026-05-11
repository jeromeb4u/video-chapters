# VideoChapters — Spec

## 1. Concept & Vision

VideoChapters is an AI-powered tool that transforms raw video transcripts into timestamped, description-rich chapter markers — the kind that YouTube creators secretly wish they had. The landing page sells speed, accuracy, and the fear of missing out on algorithmic reach. The vibe is clean, editorial, and just a little aggressive about results.

## 2. Design Language

- **Aesthetic:** Clean SaaS — structured grid layouts, plenty of whitespace, data-driven credibility signals.
- **Colors:**
  - Background: `#f1f5f9`
  - Surface: `#ffffff`
  - Border: `#cbd5e1`
  - Primary: `#dc2626` (YouTube red)
  - Secondary: `#f59e0b` (amber)
  - Success: `#16a34a`
  - Text: `#0f172a`
  - Muted: `#64748b`
- **Typography:** Inter (Google Fonts), fallback system-ui
- **Spatial system:** 8px base unit; sections use 96px vertical padding
- **Motion:** Subtle fade-ins on scroll, hover transitions 150ms ease
- **Visual assets:** Lucide React icons, no external images (placeholder divs)

## 3. Layout & Structure

- **NavBar:** Logo | Features | How It Works | Pricing | "Try Free" CTA button
- **Hero:** Centered, large headline "Chapters that keep viewers watching.", sub-copy, dual CTAs
- **Chapter Preview:** Interactive mock — URL input → loading spinner → chapter list with timestamps, descriptions, copy button
- **Features Grid:** 6-card grid (2 rows × 3 cols), icon + title + description each
- **How It Works:** 3-step horizontal layout with numbered badges
- **Stats Bar:** 3 metrics — "50K+ Videos Processed", "4.9★ Rating", "3x More Watch Time"
- **Testimonials:** 3 cards, YouTuber names with view improvement stats
- **Pricing:** 3-column card grid (Starter/Growth/Pro), feature lists, CTA buttons
- **CTA:** Full-width banner section, headline + sub-copy + button
- **Footer:** Logo, tagline, 3 nav column links, copyright

## 4. Features & Interactions

- **Chapter Preview mock:**
  - Input field with placeholder "Paste a YouTube URL or transcript..."
  - "Generate" button triggers 2s fake loading spinner
  - After loading: chapter list with timestamp badges (#dc2626 pill style), description text, copy-all button
  - Copy button copies formatted chapter text to clipboard with success state
- **NavBar:** Sticky, smooth-scroll to sections on click
- **CTA buttons:** Red primary buttons with hover brightness shift
- **Pricing cards:** Middle card (Growth) highlighted with border + badge "Most Popular"
- **Footer links:** Smooth-scroll anchors

## 5. Component Inventory

- `NavBar` — sticky top, white surface, border-bottom
- `Hero` — full-viewport-height-ish, centered text
- `ChapterPreview` — interactive demo widget with state management
- `FeaturesGrid` — 6 cards, icon + title + description
- `HowItWorks` — 3 steps, numbered circles, connecting lines
- `StatsBar` — 3 stat blocks with large numbers and labels
- `Testimonials` — 3 cards, avatar placeholder, quote, stats
- `Pricing` — 3 cards with feature lists and CTAs
- `CTA` — full-width banner section
- `Footer` — 4-column layout

## 6. Technical Approach

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with `@import "tailwindcss"` and `@theme {}`
- **Icons:** Lucide React
- **Font:** Inter via next/font/google
- **State:** React useState for demo widget
- **Deployment:** Vercel CLI with token flag
- **File structure:**
  ```
  video-chapters/
  ├── SPEC.md
  ├── package.json
  ├── next.config.js
  ├── tsconfig.json
  ├── postcss.config.js
  ├── .gitignore
  ├── app/
  │   ├── globals.css
  │   ├── layout.tsx
  │   └── page.tsx
  └── public/ (empty placeholder)
  ```