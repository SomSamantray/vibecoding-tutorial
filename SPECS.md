# Airbnb Clone — Futuristic Redesign Specs

## Vision
Transform the plain React Airbnb clone into an immersive **Warm Dusk Gradient** experience targeting weekend escape seekers. Feel: golden hour, aspirational, dreamy luxury.

---

## Target Audience
People seeking weekend getaways / chill-out experiences — aspirational, visual, emotion-driven.

---

## Design System

### Color Palette
| Role | Value |
|---|---|
| Background base | `#1a0533` (deep purple) |
| Background mid | `#3d1657` |
| Glass card fill | `rgba(255,255,255,0.06)` |
| Glass border | `rgba(255,255,255,0.12)` |
| Brand coral (kept) | `#ff7779` |
| Gold accent | `#FFD166` |
| Rose accent | `#f9a8d4` |
| Primary text | `#ffffff` |
| Secondary text | `rgba(255,255,255,0.65)` |

### Typography
- **Headings:** Playfair Display (Google Fonts)
- **Body/UI:** Inter (Google Fonts)

### Glassmorphism Card Spec
```css
background: rgba(255,255,255,0.06);
backdrop-filter: blur(12px);
border: 1px solid rgba(255,255,255,0.12);
border-radius: 16px;
```

---

## Animations

### Library Stack
```bash
npm install gsap three
```
- GSAP (ScrollTrigger, SplitText, Flip)
- Three.js (WebGL particles)

### Animation Intensity: **Immersive & Bold**

### Breakdown by Component

| Component | Animation |
|---|---|
| **Background** | Three.js warm particle mesh (coral/gold, drifting, connected lines) |
| **Header** | Transparent → frosted glass on scroll. Nav items stagger fade-in on load. |
| **Banner** | Full-viewport (100vh). SplitText character-by-character headline reveal. Ken Burns bg zoom. Glassmorphism info box. Magnetic CTA buttons. |
| **Cards (Home)** | Scroll-triggered stagger reveal (y: 60→0, opacity). 3D tilt on hover (max ±8°). Image zoom inside overflow:hidden. |
| **Search Results** | Slide-in from left with stagger (0.15s delay). Elastic heart icon on hover. Image zoom on card hover. |
| **Footer** | Fade-up entrance on ScrollTrigger. Dusk gradient background. |

---

## Scope
All pages: Home, Search Results, Header, Footer.

---

## File Changes Summary

```
public/index.html          → Add Google Fonts + canvas#bgCanvas
src/index.css              → CSS variables + global dark styles + keyframes
src/App.css                → z-index: 1 on #root
src/animations/
  particles.js             → Three.js warm particle background (NEW)
  gsapAnimations.js        → All GSAP init functions (NEW)
src/index.js               → Call initParticles()
src/components/
  Header.js/.css           → Glass scroll behavior + white icons
  Banner.js/.css           → 100vh hero + SplitText + Ken Burns + magnetic btns
  Card.js/.css             → Glassmorphism + 3D tilt + stagger
  Home.js/.css             → perspective: 1200px on section container
  SearchResult.js/.css     → Glass card + slide-in stagger + elastic heart
  SearchPage.js/.css       → Gold heading + glass filter buttons + count-up "63"
  Footer.js/.css           → Dusk gradient + fade-up entrance
```

---

## Performance Rules
- Animate only `transform` + `opacity` (GPU only)
- Three.js: `devicePixelRatio` capped at 2, single RAF loop, `pointer-events: none` on canvas
- Mobile: disable 3D tilt, reduce particles to 40
- `prefers-reduced-motion` → skip all GSAP animations

---

## Verification Checklist
- [ ] Three.js particles visible on load
- [ ] Header goes from transparent to glass on scroll
- [ ] Banner text animates character by character
- [ ] Home cards stagger in and tilt on hover
- [ ] Search results slide in with stagger
- [ ] Heart icon elastically bounces on hover
- [ ] Footer fades up on scroll
- [ ] Reduced motion mode: no animations play
- [ ] Mobile (375px): no horizontal overflow
