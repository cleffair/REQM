# PROJECT CONTEXT — ROR (Requiem of Reapers)

## 1. Organization Identity
- **Full Name:** Requiem of Reapers
- **Abbreviation:** ROR
- **Primary Competitive Game:** Valorant
- **Core Pillars:**
  - Competitive esports organization
  - Gaming community
  - Content creator collective
  - Future esports academy and talent development

ROR is positioned as an ambitious, dark cinematic esports brand — never a generic gaming clan or blog. The architecture is intentionally designed to scale across multiple games, rosters, creators, editorial releases, and organizational divisions.

## 2. Website Objectives
- Present ROR with premium, editorial, cinematic art direction.
- Anchor brand recognition around the official supplied metallic ROR logo (`/logo/ror-logo.jpg`).
- Provide clear navigation across competitive, creator, academy, news, and recruitment pathways.
- Maintain strict separation between centralized brand/domain configuration and UI components.
- Support direct route access, page refresh, mobile responsiveness, and reduced-motion accessibility.

## 3. Technical Stack
- **Framework:** React 18
- **Language:** TypeScript (strict mode)
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS 3 + centralized CSS custom properties (`src/styles/theme.css`)
- **Routing:** React Router DOM 6 (`BrowserRouter`)
- **Animation:** Framer Motion 11 (`MotionConfig reducedMotion="user"`)
- **Icons:** Lucide React

## 4. Project Architecture
```text
├── public/
│   ├── _redirects            # SPA fallback rule for static hosts
│   ├── images/
│   │   ├── esports/valorant-arena.jpg       # Esports chapter backdrop
│   │   ├── players/competitor.jpg           # Competitors panel (placeholder)
│   │   ├── creators/creator.jpg             # Creators panel (placeholder)
│   │   ├── academy/academy-facility.jpg     # Academy chapter backdrop
│   │   ├── community/crowd.jpg              # Community panel
│   │   └── hero/                            # Reserved
│   ├── logo/
│   │   └── ror-logo.jpg      # Official supplied ROR logo (unmodified)
│   └── videos/               # Reserved for hero/ambient video loops
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Container.tsx
│   │   │   ├── Eyebrow.tsx           # Indexed chapter label
│   │   │   ├── SectionHeading.tsx
│   │   │   └── SocialLinks.tsx
│   │   ├── effects/
│   │   │   ├── AmbientBackground.tsx
│   │   │   ├── ClipReveal.tsx        # Clip-path image mask reveal
│   │   │   ├── CustomCursor.tsx      # Dot + trailing ring cursor (fine pointers only)
│   │   │   ├── Parallax.tsx          # Scroll-linked transform parallax
│   │   │   ├── PopIn.tsx             # PopIn, PopLine, Annotation callout chip
│   │   │   ├── ScrollProgress.tsx    # Fixed top scroll progress hairline
│   │   │   ├── ScrollReveal.tsx      # + TextEntrance, ImageReveal, StaggerGroup
│   │   │   └── WordReveal.tsx        # Masked word-by-word headline reveal
│   │   ├── home/                     # One component per homepage chapter
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ManifestoSection.tsx
│   │   │   ├── EsportsSection.tsx
│   │   │   ├── PeopleSection.tsx
│   │   │   ├── AcademySection.tsx
│   │   │   ├── CommunitySection.tsx
│   │   │   ├── CodeSection.tsx       # Pinned horizontal-scroll "ROR Code" chapter
│   │   │   ├── JoinSection.tsx
│   │   │   └── DiscordCta.tsx        # Centralized Discord CTA (link or disabled state)
│   │   └── layout/
│   │       ├── Footer.tsx
│   │       ├── Navbar.tsx
│   │       ├── PageShell.tsx
│   │       ├── PageTransition.tsx
│   │       └── RootLayout.tsx
│   ├── data/
│   │   ├── home.ts           # Homepage copy, routes, accents, and asset paths
│   │   ├── navigation.ts     # Nav links, footer groups, legal links
│   │   └── organization.ts   # Single source of truth for brand & social config
│   ├── hooks/
│   │   ├── usePrefersReducedMotion.ts  # Reactive reduced-motion flag
│   │   └── useScrolled.ts
│   ├── lib/
│   │   └── motion.ts         # Shared Framer Motion curves & variants
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Esports.tsx
│   │   ├── Valorant.tsx
│   │   ├── Creators.tsx
│   │   ├── Academy.tsx
│   │   ├── News.tsx
│   │   ├── Join.tsx
│   │   └── NotFound.tsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── theme.css
│   ├── types/
│   │   └── organization.ts   # Brand config & future domain schemas
│   ├── App.tsx
│   └── main.tsx
├── DESIGN_SYSTEM.md
├── DEVELOPMENT_STATUS.md
├── PROJECT_CONTEXT.md
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 5. Routing Map
| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | `Home` | Eight-chapter cinematic homepage (Hero, Manifesto, Esports, People, Academy, Community, Code, Join) |
| `/about` | `About` | Organization vision and ethos |
| `/esports` | `Esports` | Multi-game competitive overview |
| `/esports/valorant` | `Valorant` | Flagship Valorant division |
| `/creators` | `Creators` | Content creator collective |
| `/academy` | `Academy` | Talent development pathway |
| `/news` | `News` | Announcements and media releases |
| `/join` | `Join` | Community & recruitment entry |
| `*` | `NotFound` | Custom 404 fallback |

## 6. Development Conventions
- **Single Source of Truth:** Never hardcode organization name, logo path, Discord invite URL, or social URLs inside components. Import from `src/data/organization.ts`.
- **No Fabricated Data:** Unavailable URLs remain `null`. Future rosters, creators, stats, and news articles must only be added once verified.
- **Palette:** black, red (`#D71936`) and neon red (`#FF2A45`) only, with silver/chrome as a neutral for type and hairlines. Do not add purple or other hues. Accent values are `'red' | 'neon' | 'silver'`. The supplied logo file stays unmodified.
- **Reduced Motion:** use `usePrefersReducedMotion` from `src/hooks/` for anything that must change live, such as the custom cursor and the pinned Code chapter. Framer Motion's `useReducedMotion` in this version does not update after mount. CSS `@media (prefers-reduced-motion: reduce)` and `MotionConfig` cover the rest.
- **Asset Fidelity:** Never crop, recolor, distort, or recreate `/logo/ror-logo.jpg`.
- **Reusable Primitives:** Compose new pages with `Container`, `SectionHeading`, `Button`, `ScrollReveal`, `TextEntrance`, `ImageReveal`, `StaggerGroup`, `WordReveal`, `PopIn`, `PopLine`, `Annotation`, `ClipReveal`, `Parallax`, `Eyebrow`, and `DiscordCta`.
- **Global Chrome:** `ScrollProgress` and `CustomCursor` mount once in `RootLayout`. The custom cursor must stay off for touch and reduced motion, and `data-cursor-label` is only for actionable media links (such as People panels).
- **Horizontal Scroll:** `CodeSection` is the single pinned horizontal chapter. Keep its copy in `src/data/home.ts`. On small screens and reduced motion it must fall back to the native swipe rail, never to a tall pinned parent.
- **Content / Presentation Split:** Homepage copy, routes, and image paths live in `src/data/home.ts`. Section components hold layout and motion only.
- **Motion Discipline:** Reuse constants and variants from `src/lib/motion.ts` and respect `prefers-reduced-motion`.
- **Strict TypeScript:** Keep `tsc -b` clean with zero unused locals or parameters.

## 7. Future Expansion Requirements
Domain interfaces are already prepared in `src/types/organization.ts`:
- `GameDivision` — Add future competitive titles beyond Valorant.
- `TeamRoster` & `PlayerProfile` — Populate verified rosters and coaching staff.
- `CreatorProfile` — Build out the creator showcase and social embeds.
- `NewsArticle` — Power an editorial news archive and article detail routes (`/news/:slug`).
- Recruitment & Discord integration — Activate automatically when `discordInviteUrl` is set.

