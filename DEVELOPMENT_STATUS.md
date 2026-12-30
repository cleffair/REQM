# DEVELOPMENT STATUS — ROR (Requiem of Reapers)

**Current Phase:** Task 02 — Cinematic Homepage Experience (Refinement Pass: black/red theme, cleanup, cursor fix)  
**Status:** Complete (TypeScript strict check, production build, and headless browser QA at 1440 / 390, reduced-motion run, and live reduced-motion toggle check)

---

## 1. Setup Instructions
```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Typecheck and build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 2. Installed Dependencies
No new packages were added in Task 02. The homepage uses the existing stack only.

### Runtime
- `react` (`^18.3.1`)
- `react-dom` (`^18.3.1`)
- `react-router-dom` (`^6.28.1`)
- `framer-motion` (`^11.15.0`)
- `lucide-react` (`^0.469.0`)

### Development
- `typescript` (`~5.7.2`)
- `vite` (`^6.0.7`)
- `@vitejs/plugin-react` (`^4.3.4`)
- `tailwindcss` (`^3.4.17`)
- `postcss` (`^8.4.49`)
- `autoprefixer` (`^10.4.20`)
- `@types/react` (`^18.3.18`)
- `@types/react-dom` (`^18.3.5`)

---

## 3. Implemented Work — Task 02 (Homepage)

### Homepage sections (in order)
- [x] **01 — Cinematic Hero** (`HeroSection`): full `100svh` composition. Logo focal point (desktop right, mobile in-flow), oversized "REQUIEM / OF REAPERS" chrome/outline typography, statement, gradient tagline, primary CTA `EXPLORE ROR` (`/about`), Discord CTA (`JOIN THE COMMUNITY`), mouse-driven red light, logo scroll parallax, scroll cue to `#identity`, chapter index, marquee transition band. The backdrop is matte black with ambient red light only; the smoke image was removed in the refinement pass.
- [x] **02 — Identity / Manifesto** (`ManifestoSection`, `id="identity"`): "MORE THAN A NAME. / MORE THAN A GAME." headline, manifesto body, oversized ghost "ROR", and three editorial pillars (01 ESPORTS / 02 COMMUNITY / 03 CREATORS) with asymmetric spans and vertical offsets.
- [x] **03 — Esports Division** (`EsportsSection`): "ENTER THE BATTLEFIELD.", "OUR FIRST BATTLEFIELD.", VALORANT lockup, meta strip, CTA `EXPLORE VALORANT` (`/esports/valorant`) + `ALL ESPORTS` (`/esports`), and dashed "TBA" slots for future divisions.
- [x] **04 — Meet the Reapers** (`PeopleSection`): "THE PEOPLE BEHIND THE NAME." with COMPETITORS and CREATORS image panels, staggered asymmetric layout, placeholder labels, CTAs `MEET OUR PLAYERS` (`/esports/valorant`) and `MEET OUR CREATORS` (`/creators`).
- [x] **05 — Academy** (`AcademySection`): "THE NEXT GENERATION STARTS HERE." cinematic band, "NEXT GEN" rail, honest status label `INTENDED INITIATIVE — IN DEVELOPMENT`, CTA `EXPLORE THE ACADEMY` (`/academy`).
- [x] **06 — Community** (`CommunitySection`): "FIND YOUR PLACE AMONG THE REAPERS.", group labels, Discord CTA (disabled "Soon" state while URL is `null`) with pending-link note, `JOIN ROR` (`/join`), and chamfered crowd visual.
- [x] **07 — The ROR Code** (`CodeSection`, `id="code"`): horizontal-scroll chapter with five code cards (COMPETE, CONNECT, CREATE, GROW, RISE). On desktop (1024px and up) the section pins and vertical scroll moves the card track sideways; on smaller screens and reduced motion it becomes a native swipe rail. The header shows a live progress line from `01` to `05`.
- [x] **08 — Final Join CTA** (`JoinSection`): "YOUR NEXT CHAPTER / STARTS WITH ROR." closing composition, ghost "ROR", CTAs `JOIN ROR` (`/join`) and `EXPLORE THE ORGANIZATION` (`/about`). Kept minimal: the badge chip was removed in the refinement pass.

### Components created
- `src/pages/Home.tsx` — now only composes the seven sections.
- `src/components/home/HeroSection.tsx`
- `src/components/home/ManifestoSection.tsx`
- `src/components/home/EsportsSection.tsx`
- `src/components/home/PeopleSection.tsx`
- `src/components/home/AcademySection.tsx`
- `src/components/home/CommunitySection.tsx`
- `src/components/home/JoinSection.tsx`
- `src/components/home/DiscordCta.tsx` — centralized Discord CTA (active link or disabled "Soon" state).
- `src/components/home/CodeSection.tsx` — pinned horizontal-scroll "ROR Code" chapter with a native swipe fallback.
- `src/components/effects/CustomCursor.tsx` — dot plus trailing ring cursor; grows over links and shows `VIEW` over people panels.
- `src/components/effects/ScrollProgress.tsx` — fixed top hairline that shows page scroll progress.
- `src/components/effects/PopIn.tsx` — `PopIn` spring text pop, `PopLine` (masked lead words plus a popping last word), and `Annotation` callout chip.
- `src/hooks/usePrefersReducedMotion.ts` — reactive reduced-motion flag used by the cursor and the Code chapter.
- `src/components/effects/WordReveal.tsx` — masked word-by-word headline reveal.
- `src/components/effects/Parallax.tsx` — scroll-linked transform parallax (`useScroll`).
- `src/components/effects/ClipReveal.tsx` — clip-path image mask reveal.
- `src/components/common/Eyebrow.tsx` — indexed chapter label.
- `src/data/home.ts` — all homepage copy, routes, accents, and asset paths.

### Modified existing files
- `src/styles/globals.css` — added `.text-outline`, `.text-outline-strong`, `.text-gradient-red` (renamed from `.text-gradient-rp`), `.animate-marquee` + keyframes, `.no-scrollbar`, and the fine-pointer rule that hides the native cursor while the custom cursor is active.
- `src/components/layout/Navbar.tsx` — desktop nav items no longer wrap at 1024px (`whitespace-nowrap`, tighter `lg` padding); inactive links get an animated hover underline.
- `src/components/layout/RootLayout.tsx` — mounts the global `ScrollProgress` bar and `CustomCursor`.
- `src/components/layout/PageShell.tsx` — interior page hero upgraded to match the homepage language: oversized chrome title with a gradient last word, outlined ghost word, column rules, ambient light, and a popping status chip.
- `src/components/common/Button.tsx` — filled buttons (`primary`, `neon`) get a skewed light sweep on hover; disabled buttons stay static. The `discord` variant was renamed to `neon` and recolored to neon red; the primary hover shifts from `#ea2140` to neon red.
- `src/components/home/{Manifesto,Esports,People,Academy,Community,Join}Section.tsx` — headlines use `PopLine` (masked lead words, popping last word); markers and notes use `Annotation` chips; people panels set `data-cursor-label="VIEW"`. No copy was invented inside components. The Join badge was removed in the refinement pass.
- `src/data/home.ts` — added `PLACEHOLDER_LABEL` and the `code` chapter copy; chapter total is now `08` and Join is chapter `08`. Accent type is `'red' | 'neon' | 'silver'`; `join.badge` and `heroAtmosphere` were removed.

### Refinement pass (theme, cleanup, cursor)
- **Theme is black, red and neon red only.** All purple tokens, classes and gradients are removed. `--color-accent-purple*` became `--color-accent-neon*` (`#ff2a45` / `rgba(255,42,69,…)`); the `purple` accent key became `neon`; `.text-gradient-rp` became `.text-gradient-red` (red → silver → neon red); `AmbientBackground` now drifts two red washes (primary red and neon red). Silver/chrome stays as a neutral for type and hairlines.
- **Hero smoke image removed.** `public/backgrounds/hero-atmosphere.jpg` and `HOME_ASSETS.heroAtmosphere` are deleted. The hero uses a matte black vignette and ambient red light only.
- **Join badge removed.** The `OPEN TO PLAYERS, CREATORS AND SUPPORTERS` chip and `join.badge` are deleted to simplify the closing chapter.
- **Placeholder media regenerated in black/red.** `creator.jpg`, `crowd.jpg`, `academy-facility.jpg`, and `valorant-arena.jpg` were regenerated with red lighting only. `competitor.jpg` was already red/black. All five images were re-encoded to JPEG (quality 82, about 383 KB total).
- **Cursor fix.** New `src/hooks/usePrefersReducedMotion.ts` tracks the media query live (Framer Motion's `useReducedMotion` in this version does not update after mount). `CustomCursor` uses it: if reduced motion is turned on while the page is open, it removes `has-custom-cursor`, removes its listeners, unmounts, and the native cursor returns. Turning reduced motion off restores the custom cursor.
- **Code chapter reacts live too.** `CodeSection` uses the same hook, so the pinned chapter swaps to the swipe rail at once when reduced motion changes.
- **Small simplification:** the custom cursor ring no longer uses backdrop blur; the Join badge and hero smoke layer were removed.

### Animations implemented
- Hero entrance sequence: backdrop → ambient lighting → logo → headline words → statement → CTAs → scroll cue (roughly 1.9s total).
- Scroll-link parallax on hero backdrop, hero logo, hero content exit fade, and both full-bleed section images.
- Word-mask headline entrances (`WordReveal`) on every section title.
- Progressive supporting-copy reveals and staggered pillars (`ScrollReveal`, `StaggerGroup`, `StaggerItem`).
- Clip-path image reveals (`ClipReveal`) with settle zoom on People and Community visuals.
- Hover: image zoom + accent glow + accent bar growth + border highlight on panels; button lift/shift from existing `Button`.
- Ambient layers: existing `AmbientBackground`, mouse-follow light in hero, infinite marquee band, animated scroll cue.
- Text popups: `PopLine` gives each headline one popping accent word; `Annotation` chips pop in at chapter markers, status labels, and media notes (People and Community placeholder labels, Academy status, Esports division label, Manifesto marker).
- Horizontal scroll: `CodeSection` pins a `h-screen` viewport inside a `320vh` wrapper on desktop and maps scroll progress to a measured `translateX` on the card track. Below 1024px and for reduced motion it renders a native snap-scroll rail. The header progress line fills with the same scroll progress.
- Custom cursor: on fine pointers without reduced motion, a spring dot plus trailing ring replaces the native pointer. The ring grows over links and buttons (36 → 56px) and opens to 84px with a `VIEW` label over People panels. Touch devices and reduced motion keep the native cursor. The preference is tracked live, so toggling reduced motion removes the cursor and restores the native one at once.
- Scroll progress: a fixed 2px red → silver → neon red hairline at the top of the viewport, driven by `useScroll` and smoothed with a spring.
- Button light sweep on `primary` and `discord` buttons; animated hover underline on inactive desktop nav links.
- Reduced motion: every new primitive returns static content when `prefers-reduced-motion` is set. The horizontal chapter becomes a static swipe rail; the custom cursor is not mounted.

### Assets used
| Asset | Type | Notes |
| :--- | :--- | :--- |
| `public/logo/ror-logo.jpg` | Supplied brand logo | Unmodified. Hero frame uses a CSS edge mask that fades only the outer border of the image so the dark backdrop blends into the page. |
| `public/images/esports/valorant-arena.jpg` | Generated placeholder | FPS player at a monitor in a dark arena, black and red lighting only. No game logos or copyrighted assets. |
| `public/images/players/competitor.jpg` | Generated placeholder | Competitor portrait under red rim light, labelled "Placeholder Visual". |
| `public/images/creators/creator.jpg` | Generated placeholder | Creator at a microphone in red studio light, labelled "Placeholder Visual". |
| `public/images/academy/academy-facility.jpg` | Generated placeholder | Dark training facility with red lighting only. |
| `public/images/community/crowd.jpg` | Generated placeholder | Arena crowd under red stage lights. |

The hero smoke image (`public/backgrounds/hero-atmosphere.jpg`) was removed. All generated images were re-encoded to JPEG (quality 82) and total about 383 KB for the five files. They are placeholders and must be replaced with official ROR media when available.

---

## 4. Current Routes (all verified rendering with no console errors)
- `/` — Cinematic homepage (7 sections)
- `/about` — About ROR (shell)
- `/esports` — Esports overview (shell)
- `/esports/valorant` — Valorant division (shell)
- `/creators` — Our Creators (shell)
- `/academy` — ROR Academy (shell)
- `/news` — News and Media (shell)
- `/join` — Join ROR (shell)
- `*` — Not Found (404)

---

## 5. Verification Results (Task 02)
- **TypeScript (`tsc -b`):** 0 errors.
- **Production build (`npm run build`):** passed (`dist/index.html` 1.12 kB, CSS 47.99 kB, JS 365.44 kB; built in ~12s).
- **Headless Chrome QA** (Chrome 159 headless, script `.freebuff/cdp-shoot.mjs`):
  - Refinement pass: 1440×900 homepage with 14 scroll steps and 390×844 with 12 steps; screenshots reviewed. Hero, People, Academy, Community, Code, Join, and `/about` reviewed after the recolor.
  - No console errors, no exceptions, no failed network requests. No horizontal overflow (`docW === innerW` at 1440 and 390). All images load on scroll.
  - Earlier pass also verified 1920×1080, 1024×768, 768×1024, and all routes.
  - Pinned horizontal chapter: verified at 1440 and 1024. The track moves across all five cards while the section is pinned. The native swipe rail is verified at 390 and at 768.
  - Every homepage link points to an existing route. Disabled Discord buttons (neon outline) render in the hero and community sections while `discordInviteUrl` is `null`.
  - Reduced-motion mode (1440): content is fully visible, static, and error-free. The ROR Code chapter renders as a swipe rail and no pinned scroll is added.
- **Custom cursor and live reduced-motion toggle** (headless Chrome with real mouse events, script `.freebuff/cursor-check.mjs`):
  - Fine pointer detected; `has-custom-cursor` is set; body cursor computes to `none`.
  - Hover on a People panel link: ring grows to 84px with the label `VIEW`; dot hides.
  - Hover on a regular nav link: ring grows to 56px with no label. Pointer leaves the window: cursor fades out.
  - Reduced motion turned ON while the page was open: `has-custom-cursor` removed, cursor DOM unmounted, body cursor back to `auto`, and the Code chapter switched to its swipe rail.
  - Reduced motion turned OFF again: custom cursor restored (`has-custom-cursor` set, cursor DOM mounted) and the Code chapter returned to the pinned layout.
- **Screenshots:** refinement pass `.freebuff/shots/v4desk-*.jpg`, `v4mob-*.jpg`, `v4red-*.jpg`, `v4about-*.jpg`; earlier passes `desk3-*`, `mob3-*`, `lg3-*`, `t768-*`, `w1920-*`, `red3-*`, `redm3-*`, `about3-*`, `desktop-*`, `mobile-*`, `tab1024-*`, `tab768-*`, `wide1920-*`, `reduced-*`.

---

## 6. Known Limitations
- **Discord invite URL is `null`** in `src/data/organization.ts`. Hero and community Discord CTAs show a disabled "Soon" state. Set `discordInviteUrl` to activate both automatically.
- **Homepage media is generated placeholder art**, not official ROR photography. Player/creator panels are labelled "Placeholder Visual". The five images use black/red lighting only and live in `public/images/`. Replace them when official assets arrive.
- **No rosters, results, statistics, creators, or news** are shown. Nothing is fabricated.
- **Academy** is presented as an intended initiative in development, not an active program.
- **Social links and contact email** remain `null`; footer socials show "Soon".
- **Legal pages** are not authored yet.
- **Hero copy and tagline** ("Rise Beyond the End.") are proposed creative copy in `src/data/home.ts`, not verified organizational slogans.
- **Video loops** are not used; `public/videos/` stays reserved for future ambient footage.
- **Hero hover lighting** is mouse-only and disabled for reduced motion and touch input.
- **Custom cursor** is desktop-only (fine pointer, no reduced motion). Touch devices and reduced-motion users keep the native cursor. The live reduced-motion toggle was verified in headless Chrome with real mouse events, not on a physical mouse or in a real OS settings change.
- **Horizontal chapter on mobile/reduced motion** is a native swipe rail, not a pinned scroll. Swipe gestures were not tested on a real touch device; layout and overflow were verified in headless Chrome.
- **"The ROR Code" copy** (COMPETE, CONNECT, CREATE, GROW, RISE) is proposed creative copy in `src/data/home.ts`, not verified organizational statements.
- **The official logo file** (`/logo/ror-logo.jpg`) contains its own violet/red artwork. It is kept unmodified and is the only place violet can still appear on the site.

---

## 7. Recommended Next Task
**Task 03 — Interior Pages:** upgrade `/esports/valorant`, `/creators`, `/academy`, `/join`, `/about`, and `/news` from shells to content pages that reuse the Task 02 primitives (`WordReveal`, `Parallax`, `ClipReveal`, `Eyebrow`, `DiscordCta`), and activate the real Discord invite when it is published.
