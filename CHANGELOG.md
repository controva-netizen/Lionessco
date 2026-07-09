# Changelog

## 2026-07-09 — Responsive Mobile/Desktop Refactor + Hero Gradient Fix

### Fixed
- **Hero gradient visibility (`src/pages/Home.tsx`)**
  - Reduced the opaque coral glare on the left side of the homepage hero so Emma is visible on mobile.
  - Increased hero image opacity on mobile from `20%` to `40%`.
  - Changed gradient overlay from a solid coral block to a softer fade:
    - Before: `linear-gradient(to right, #d9927a 0%, #d9927a 35%, transparent 100%)`
    - After: `linear-gradient(to right, rgba(217,146,122,0.92) 0%, rgba(217,146,122,0.3) 35%, transparent 72%)`

### Changed — Global responsive styles (`src/index.css`)
- Added `text-wrap: balance` to headings and `text-wrap: pretty` to paragraphs.
- Added `max-width: 100%` to images/videos/SVGs to prevent overflow.
- Refined `.section-p` padding for mobile/tablet/desktop breakpoints.
- Added `.container-px` helper for consistent horizontal padding.
- Added responsive typography utilities:
  - `.text-hero-main`
  - `.text-hero-script`
  - `.text-hero-page`
  - `.text-section-title`
  - `.text-section-subtitle`
  - `.text-card-title`
- Added `.btn-mobile-full` utility so buttons stretch full-width on small screens.

### Changed — Navigation (`src/components/Navigation.tsx`)
- Reduced nav pill height and padding on mobile.
- Scaled logo down for smaller screens (`h-9` mobile, `h-11` desktop).
- Increased mobile menu toggle touch target.
- Improved mobile menu spacing, font sizes, and close button.
- Made "Book a Call" button full-width inside the mobile menu.

### Changed — Footer (`src/components/Footer.tsx`)
- Reduced outer/footer padding on mobile.
- Reduced column gap and bottom margin on small screens.

### Changed — Home page (`src/pages/Home.tsx`)
- Hero now uses responsive viewport height and scaled typography.
- Hero background image is visible on mobile with a readable gradient overlay.
- Hero CTAs stack full-width on mobile and sit side-by-side on desktop.
- "As Seen In" logos scale down and wrap on small screens.
- Services grid uses tighter gaps and padding on mobile.
- Stats numbers scale with viewport width.
- Process and testimonial cards use reduced padding on mobile.
- Final CTA text/button adapted for small screens.

### Changed — About page (`src/pages/About.tsx`)
- Hero image now visible on mobile with softer overlay.
- Mission/Vision, Emma's Story, Values, Differentiators, and Ideal Clients sections use responsive gaps, padding, and font sizes.
- Image/text sections stack cleanly on mobile with rounded inset images.

### Changed — Services page (`src/pages/Services.tsx`)
- Hero image visible on mobile.
- Service list cards and feature grids use responsive padding/gaps.
- Partnership image section stacks on mobile.
- "How It Works" cards reduced for small screens.

### Changed — Workshops page (`src/pages/Workshops.tsx`)
- Hero image visible on mobile.
- Workshop cards use reduced padding and full-width CTA buttons on mobile.
- Experience image section stacks on mobile.
- Approach grid adapted for mobile.

### Changed — Coaching page (`src/pages/Coaching.tsx`)
- Hero image visible on mobile.
- Pricing cards use responsive padding and scaled prices.
- Coaching Experience image section stacks on mobile.
- Coaching areas grid uses tighter spacing on mobile.

### Changed — Resources page (`src/pages/Resources.tsx`)
- Hero image visible on mobile.
- Free/premium resource cards use responsive padding, icon sizes, and font sizes.
- Workspace image section stacks on mobile.
- Newsletter form buttons stretch full-width on mobile.

### Changed — Contact page (`src/pages/Contact.tsx`)
- Hero image visible on mobile.
- Contact info and form stack vertically on mobile.
- Form fields and submit button use full-width mobile layout.
- Image/warmth section stacks on mobile.
- FAQ items use reduced font sizes and spacing on mobile.

### Verified
- `npm run build` passes successfully (TypeScript + Vite production build).
- Dev server starts and serves pages correctly.
