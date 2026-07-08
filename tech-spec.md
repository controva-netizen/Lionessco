# Tech Spec — The Lioness Co

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.1 | UI framework |
| react-dom | ^19.1 | DOM renderer |
| @react-three/fiber | ^9.1 | React renderer for Three.js (3D text carousel) |
| @react-three/drei | ^10.0 | Helpers: `Text` 3D text, utilities |
| three | ^0.175 | 3D engine (peer dep of R3F) |
| gsap | ^3.13 | Animation engine, ScrollTrigger, SplitText |
| @gsap/react | ^2.1 | `useGSAP` hook for GSAP in React |
| lenis | ^1.3 | Smooth scroll with inertia |
| lucide-react | ^0.473 | Icons (Sparkles, Users, TrendingUp, HeartHandshake, Menu, X, ChevronDown, Check, Instagram, Linkedin, Quote) |
| imagesloaded | ^5.0 | Image load detection (hero texture preload) |

**Dev:** typescript, @types/react, @types/react-dom, @types/three, vite, @vitejs/plugin-react, tailwindcss, @tailwindcss/vite, autoprefixer

**Fonts (Google Fonts via `<link>`):** Playfair Display (400, 400i, 700), Cormorant Garamond (300, 300i, 400), Inter (400, 500), DM Sans (400, 500)

---

## Component Inventory

### Layout
| Component | Source | Notes |
|-----------|--------|-------|
| Navigation | Custom | Fixed top bar. Transparent→solid transition on scroll (80vh threshold). Mobile: hamburger → fullscreen overlay. |
| Footer | Custom | 4-column link grid on dark charcoal. |

### Sections
| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Hosts blur canvas + R3F canvas + HTML overlay (headline, subheadline, CTAs). |
| TrustedBy | Custom | Logo band with grayscale treatment. |
| ServicesOverview | Custom | 2×2 card grid with icon circles. |
| AboutBio | Custom | Asymmetric 45/55 split: portrait + text. |
| ResultsTestimonials | Custom | Dark band. Counter animation + swipeable testimonial carousel. |
| HowItWorks | Custom | 3-column process with dashed connector lines. |
| PricingSection | Custom | 3-tier pricing cards, middle card featured. |
| FAQSection | Custom | Sticky heading left + accordion right. |
| FinalCTA | Custom | Centered CTA on dark charcoal. |

### Reusable Components
| Component | Source | Used By |
|-----------|--------|---------|
| BlurBackgroundCanvas | Custom (WebGL) | HeroSection — vanilla WebGL canvas, owns its own GL context. See §Implementation Strategy. |
| TextCarouselCanvas | Custom (R3F) | HeroSection — 3D cylindrical text carousel using drei `Text`. |
| SectionReveal | Custom | All content sections — GSAP ScrollTrigger fade-up wrapper. Reusable: accepts children, animation variant, stagger delay. |
| CounterStat | Custom | ResultsTestimonials — animated number count-up. |
| TestimonialSlider | Custom | ResultsTestimonials — CSS scroll-snap horizontal carousel with pagination dots. Touch swipe + 6s auto-advance. |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Mouse-reactive radial blur background | Vanilla WebGL | Fragment shader with 24-sample circular blur kernel. Mouse position → `u_center` uniform with 0.05 lerp. `u_rotation` increments 0.002/frame for subtle swirl. | **High** 🔒 |
| 3D cylindrical text carousel | @react-three/fiber + drei `Text` | Letters positioned radially around Y axis at calculated angles. Per-frame: rotate group at -0.005 rad/frame; per-letter hover wave via `sin(time + index*0.25)*0.15` on Y position. | **High** 🔒 |
| Hero text entrance | GSAP | Headline, subheadline, CTAs fade-up with stagger 0.15s. Triggers after texture load. | Medium |
| Section fade-up entrance | GSAP ScrollTrigger | translateY(40px)→0, opacity 0→1, stagger 0.12s. `start: "top 80%"`, `toggleActions: "play none none none"`. | Low |
| Section fade-in | GSAP ScrollTrigger | Opacity 0→1, duration 1.0s. For images. | Low |
| Card scale-up entrance | GSAP ScrollTrigger | scale(0.95)→1, opacity 0→1, `back.out(1.2)`, stagger 0.1s. | Low |
| Stats counter | GSAP | `gsap.to` on proxy object, `onUpdate` writes to DOM. Duration 2.0s, `power2.out`. Triggered at 70% viewport. | Medium |
| Nav color transition | CSS + scroll listener | Toggle CSS classes at 80vh threshold. `transition: 0.4s` on bg, color, shadow. | Low |
| Mobile menu overlay | GSAP | Fade-in bg 0.3s. Links stagger fade-up 0.08s each. | Low |
| Accordion expand | CSS | `max-height` transition 0.4s ease. No JS animation needed. | Low |
| Button hover | CSS | `transition: 0.3s` on bg-color, transform scale. | Low |
| Card hover lift | CSS | `transition: 0.4s` on translateY, box-shadow. | Low |
| Scroll indicator bounce | CSS keyframes | translateY 0→8px, 2s infinite. | Low |
| Smooth scrolling | Lenis | `lerp: 0.1`, `duration: 1.2`. Wired to GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`. | Low |

---

## State & Logic

### BlurBackgroundCanvas ↔ HeroSection Orchestration
The blur canvas uses its own WebGL context (not R3F). It must signal when the texture is loaded so HeroSection can trigger the text entrance animation. Pattern: pass an `onReady` callback into `BlurBackgroundCanvas`; it resolves after `loadTexture() → initGL()`. HeroSection holds a `blurReady` boolean; when true, GSAP timeline plays the headline/subheadline/CTA stagger.

### Dual Canvas Stacking (Hero)
Two independent canvas elements stack in the hero:
1. **Blur canvas** (z-index: 0) — vanilla WebGL, full viewport, renders the lifestyle texture with radial blur.
2. **R3F canvas** (z-index: 1) — transparent background (`alpha: true`), renders the 3D text carousel.
3. **HTML overlay** (z-index: 2+) — headline, subheadline, CTAs, scroll indicator.

Both canvases must resize together on window resize. Use a shared resize handler or `ResizeObserver` on a container div.

### Navigation Scroll State
A single scroll listener tracks `window.scrollY` against `window.innerHeight * 0.8`. Toggles a boolean `scrolled` that switches CSS classes for nav background (transparent→cream), text color (white→charcoal), and shadow. Uses `requestAnimationFrame` throttling, not per-scroll re-render.

### Testimonial Slider State
Tracks `activeIndex` (0-based). Auto-advances every 6s via `setInterval`. Pauses on hover (mouseenter/mouseleave) and on touch. Pagination dots update `activeIndex` on click. CSS `scroll-snap-type: x mandatory` on the container for native swipe feel.

---

## Other Key Decisions

### MSDF Text → drei `Text`
The design.md specifies MSDF (Multi-Signed Distance Field) text rendering for the 3D carousel. This requires font atlas generation via `msdf-bmfont-xml`, custom ShaderMaterial, and complex glyph metric handling. **Decision**: Replace with **drei's `Text` component**, which renders crisp 3D text using troika-three-text under the hood. This achieves the same visual result (thin serif letters in 3D space) without build-time font processing or custom shaders. Trade-off: slightly less control over exact glyph rendering, but significantly simpler implementation and maintenance.

### WebGL Fallback
If WebGL is unavailable (detected via `canvas.getContext('webgl')` returning null), the blur background falls back to the lifestyle image as a CSS `background-image` with `filter: blur(40px)`. The R3F canvas falls back to a static text layout or is hidden. Detect once at mount, not per-frame.

### DPR Cap
Both canvases use `Math.min(window.devicePixelRatio, 2)` to prevent performance issues on 3x displays (e.g., iPhone Retina).
