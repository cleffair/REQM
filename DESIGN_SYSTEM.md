# DESIGN SYSTEM — ROR (Requiem of Reapers)

**Direction:** Dark Cinematic Esports  
**Core Aesthetic:** Deep matte black surfaces, subtle red and neon red rim illumination, chrome/metallic typographic accents, editorial negative space, and disciplined motion. Black, red and neon red are the only theme hues.

---

## 1. Brand Color Tokens
All color tokens are centralized in `src/styles/theme.css` and mapped inside `tailwind.config.js`.

| Token | CSS Variable | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary Background | `--color-bg-primary` | `#080609` | Global canvas, header base, footer |
| Secondary Background | `--color-bg-secondary` | `#111014` | Alternating editorial bands |
| Elevated Surface | `--color-bg-elevated` | `#19161D` | Future cards, drawers, overlays |
| Primary Text | `--color-text-primary` | `#F2F0F5` | Headlines, active navigation, key copy |
| Secondary Text | `--color-text-secondary` | `#A5A0AB` | Body copy, inactive navigation |
| Muted Text | `--color-text-muted` | `#6F6A77` | Unconfigured links, copyright, metadata |
| Accent Red | `--color-accent-red` | `#D71936` | Primary CTAs, competitive emphasis, right wash, primary hover shifts to neon red |
| Accent Neon Red | `--color-accent-neon` | `#FF2A45` | Neon accents, outlined CTAs, creator/academy highlights, left wash |
| Metallic Silver | `--color-metallic-silver` | `#D9D9E0` | Chrome headlines, hairline dividers, eyebrows |
| Subtle Border | `--color-border-subtle` | `rgba(217,217,224,0.10)` | Editorial grid rules and dividers |
| Strong Border | `--color-border-strong` | `rgba(217,217,224,0.24)` | Interactive hover borders |

**Palette rule:** the interface uses black, red (`#D71936`) and neon red (`#FF2A45`) only. Silver/chrome is neutral and is used for type, hairlines and borders. No other hues are used in the UI. The official logo file is not modified.

---

## 2. Typography
Loaded via Google Fonts in `index.html`.

- **Display Font:** `Oswald` (weights 400, 500, 600, 700) — uppercase, condensed, tight line-height for high-impact headlines, nav links, buttons, and section labels.
- **Body Font:** `Manrope` (weights 300, 400, 500, 600, 700) — crisp modern sans-serif for editorial copy and metadata.

### Fluid Type Scale
| Utility | Size (`clamp`) | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- |
| `text-hero` | `clamp(3.25rem, 9vw, 8.25rem)` | `0.92` | `0.02em` |
| `text-display-xl` | `clamp(2.5rem, 6vw, 5.5rem)` | `0.96` | `0.02em` |
| `text-display-lg` | `clamp(2rem, 4.5vw, 3.75rem)` | `1.02` | `0.025em` |
| `text-display-md` | `clamp(1.5rem, 3vw, 2.5rem)` | `1.08` | `0.03em` |
| `text-eyebrow` | `0.75rem` | `1.2` | `0.24em` |

### Special Treatments
- `.text-chrome` — Vertical white-to-silver-to-gunmetal metallic text gradient for hero headlines.
- `.text-outline` / `.text-outline-strong` — Transparent fill with a 1px / 1.5px silver stroke. Used for secondary headline lines, ghost index numbers, and oversized background words.
- `.text-gradient-red` (was `.text-gradient-rp`) — Horizontal red → silver → neon red gradient type for taglines and the closing line of a headline.
- `.clip-angled` / `.clip-angled-sm` — Subtle chamfered corner cuts for signature esports CTAs.
- `.animate-marquee` — 42s linear infinite horizontal ticker (translate3d only). Used for the hero-to-manifesto transition band.
- `.no-scrollbar` — hides the scrollbar on the native horizontal swipe rail (mobile and reduced motion).
- **Button light sweep** — `primary` and `discord` buttons carry a skewed white light band on a pseudo-element. It crosses the button once on hover. Disabled buttons do not sweep.
- **Custom cursor** (`.has-custom-cursor`) — on fine pointers without reduced motion, the native cursor is hidden and replaced by a spring dot plus a trailing ring. Ring size: 36px idle, 56px over links and buttons, 84px with a label when the target has `data-cursor-label`. Touch devices and reduced motion keep the native cursor. It reacts live: if reduced motion is turned on while the page is open, the component unmounts, the `has-custom-cursor` class is removed and the native cursor returns. Turning reduced motion off restores the custom cursor.
- **Scroll progress** — a fixed 2px hairline at the top of the viewport, red → silver → neon red, driven by `useScroll` and smoothed with a spring. It sits above the navbar.

### Homepage Typography Patterns
- **Chapter eyebrow** (`Eyebrow` component): short accent rule (`w-8 h-px`) plus `text-eyebrow`, `tracking-[0.26em]`, silver. Label format: `NN — CHAPTER NAME`.
- **Headline pair**: line 1 in `.text-chrome`, line 2 in `.text-outline-strong` (or `.text-chrome` / `.text-gradient-red`). One idea per line, tight leading (`0.9–0.92`).
- **Oversized display sizes**: headlines use `clamp(2.5rem, 6vw, 6rem)`-style values above `text-display-lg`; hero uses up to `10rem` on desktop.
- **Ghost words**: background chapter words use `.text-outline` at `0.2–0.4` opacity, `select-none`, `aria-hidden`.

---

## 3. Spacing & Layout System
- **Max Content Width:** `90rem` (`max-w-content`) via `Container`.
- **Responsive Horizontal Gutters:** `px-5 sm:px-8 lg:px-12 xl:px-14`.
- **Section Vertical Rhythm:** `py-section` (`clamp(4.5rem, 10vw, 8.5rem)`) and `py-section-sm` (`clamp(3rem, 6vw, 5.5rem)`).
- **Navigation Height:** `4.5rem` (`72px`).

---

## 4. Component Styling

### Buttons (`src/components/common/Button.tsx`)
Supports React Router `to`, native `href` (with optional `external`), and `<button>` seamlessly.
- `primary`: Crimson fill (`#D71936`), chamfered corners, subtle red glow; hover shifts to neon red (`#FF2A45`).
- `secondary`: Translucent dark surface with hairline silver border.
- `neon` (was `discord`): Neon red outline button (`#FF2A45` border and soft glow) with a transparent dark fill. Used for Discord CTAs and the Academy CTA; gracefully renders disabled when `discordInviteUrl` is `null`.
- `ghost`: Borderless inline editorial action with directional arrow shift.

### Navigation (`src/components/layout/Navbar.tsx`)
- Fixed compact top bar (`4.5rem`).
- Translucent dark gradient at top; transitions to `bg-[#080609]/90 backdrop-blur-md border-b border-white/10` on scroll.
- Active route uses a shared Framer Motion `layoutId` underline gradient (`#D71936 → #D9D9E0 → #FF2A45`).
- Full-screen accessible mobile drawer with Escape-key close and body scroll lock.

### Brand Logo
- Asset path: `/logo/ror-logo.jpg`.
- Rendered with `object-contain` and zero color filters, distortions, or geometry changes.
- Hero logo frame: the image carries a two-layer CSS `mask-image` (linear fades on the outer 10% horizontally and 12% vertically, `mask-composite: intersect`) so the asset's own dark backdrop blends into the page atmosphere. The emblem stays untouched.
- Logo is never used as a background texture.

---

## 5. Animation Principles
Defined in `src/lib/motion.ts` and exposed via `src/components/effects/*`.

- **Easing Curve:** `[0.22, 1, 0.36, 1]` (cinematic deceleration — weighted and deliberate).
- **Duration Tiers:** Fast `0.22s`, Base `0.42s`, Slow `0.68s`, Page Transition `0.38s`.
- **Primitives:**
  - `PageTransition` — Route fade + subtle vertical settle inside `AnimatePresence mode="wait"`.
  - `ScrollReveal` — Below-the-fold fade/translate reveal (`viewport={{ once: true, amount: 'some' }}`).
  - `TextEntrance` — Masked vertical slide-in for display headlines.
  - `WordReveal` — Masked word-by-word reveal (`y: 112% → 0`) with `stagger` and `delay`. Takes `wordClassName` so gradient/outline treatment applies per word.
  - `ImageReveal` — Restrained scale-down (`1.04 → 1.0`) + fade for media.
  - `ClipReveal` — `clip-path: inset(0 0 100% 0 → 0)` upward image mask with a `1.09 → 1` settle zoom.
  - `Parallax` — Scroll-linked transform (`useScroll` + `useTransform`, no scroll listeners). `speed` is the travel in px. Apply to background layers that extend beyond their frame (`-top-[14%] h-[128%]`).
  - `StaggerGroup` / `StaggerItem` — Coordinated sequential child reveals.
  - `PopIn` — Scroll-triggered spring pop: `scale 0.62 → 1`, `y 20 → 0`, `blur 8px → 0`. Used for accent words and callouts.
  - `PopLine` — Headline line: leading words via `WordReveal` (mask), final word via `PopIn` (pop). Takes `wordClassName`, `popClassName`, and `delay`.
  - `Annotation` — Small bordered callout chip with an accent dot that pops in on scroll. Used for chapter markers, status labels, and media notes. It has no uppercase transform of its own; copy is written in uppercase in `src/data/home.ts`.
  - `CustomCursor` / `ScrollProgress` — Global cursor and scroll progress. Mounted once in `RootLayout`.
  - `usePrefersReducedMotion` (`src/hooks/`) — Reactive reduced-motion flag that updates when the OS setting changes. Use it where the page must change live (`CustomCursor`, `CodeSection`). Framer Motion's `useReducedMotion` in this version does not update after mount.
  - `AmbientBackground` — Slow, GPU-composited red and neon red radial drift over matte black.
- **Homepage conventions:**
  - Entrance order in the hero: backdrop → ambient light → logo → headline words → statement → CTAs → scroll cue, all within about 2s.
  - Headlines reveal word by word; body copy only fades/rises. Never animate a paragraph letter by letter.
  - Section rhythm: full-bleed image chapters (Esports, Academy) alternate with matte-black editorial chapters (Manifesto, People, Community, Code, Join).
  - Each chapter has a stable `id` anchor (`identity`, `code`) for deep links.
  - Hover: images zoom `1.06–1.07` over `1.4s`; accent bars and glow overlays grow/fade over `0.5–0.7s`; borders brighten to `white/25`.
  - Text popups: each headline gets one popping accent word (usually the last word via `PopLine`); `Annotation` chips pop in at chapter markers, status labels, and media notes. Do not pop every word.
  - Horizontal chapter: `CodeSection` pins a `h-screen` viewport inside a `320vh` wrapper on `lg+` (1024px and up). Track translation is measured as `track.scrollWidth − innerWidth` and mapped to scroll progress with `useTransform`. The header progress line uses the same progress value. Below `lg` and for reduced motion, the chapter renders a native snap-scroll rail (`.no-scrollbar`, keyboard-focusable region). The choice updates live when reduced motion changes.
  - Cursor: People panel links set `data-cursor` and `data-cursor-label="VIEW"`; all links and buttons automatically grow the ring.
  - One centered chapter only (Join). All other sections use asymmetric or horizontal layouts.
- **Accessibility:** Global `<MotionConfig reducedMotion="user">` plus CSS `@media (prefers-reduced-motion: reduce)` safeguard. Redundant hero visuals are `aria-hidden` and paired with an `sr-only` heading; disabled Discord CTAs carry a descriptive `aria-label`.

---

## 6. Responsive Design Rules
- Mobile-first Tailwind breakpoints (`sm`, `md`, `lg`, `xl`).
- `overflow-x: clip` on `html` and `body` to prevent horizontal overflow without breaking sticky/fixed positioning.
- Fluid `clamp()` typography scales smoothly from 360px phones to ultrawide displays.
- Touch targets maintain comfortable height (`h-10`/`h-11`/`h-12`).
- The custom cursor only mounts for `(pointer: fine)` without reduced motion. The horizontal pinned chapter only runs at `min-width: 1024px` without reduced motion.

---

## 7. Visual Do's and Don'ts

### Do
- Use generous negative space and crisp hairline dividers.
- Keep the palette to black, red (`#D71936`) and neon red (`#FF2A45`). Use silver/chrome only as a neutral for type and hairlines.
- Keep the hero backdrop as pure black plus ambient red light. Do not add smoke or texture images behind the hero.
- Keep layouts editorial, asymmetric where appropriate, and typographically bold.
- Use metallic silver (`#D9D9E0`) for subtle accents and active details.

### Don't
- Do not introduce random neon colors outside the ROR palette.
- Do not use generic rounded SaaS cards or heavy glassmorphism panels.
- Do not over-stack borders or decorative icons.
- Do not alter, recreate, or filter the supplied ROR logo.
- Do not add distracting, bouncy, or heavy continuous animations.
- Do not pop more than one accent word per headline, and do not put labels on the cursor for non-actionable elements.
- Do not add a second pinned horizontal section on one page; one is the limit.
- Do not use any hue outside black, red and neon red in the UI, and do not reintroduce purple.
- Do not add badge chips or extra callouts to the Join chapter; it stays minimal.

