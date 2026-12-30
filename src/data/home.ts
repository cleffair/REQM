/**
 * Homepage content and media configuration for ROR (Requiem of Reapers).
 * Copy, routes, and asset paths live here so sections stay purely presentational.
 *
 * NOTE: Proposed creative copy is centralized here for easy editing.
 * Player/creator visuals are clearly labelled placeholders. No rosters,
 * results, or statistics are invented.
 */

export const HOME_ASSETS = {
  valorantArena: '/images/esports/valorant-arena.jpg',
  competitor: '/images/players/competitor.jpg',
  creator: '/images/creators/creator.jpg',
  academyFacility: '/images/academy/academy-facility.jpg',
  communityCrowd: '/images/community/crowd.jpg',
} as const;

export type HomeAccent = 'red' | 'neon' | 'silver';

/** Shared label for generated or non-official media. */
export const PLACEHOLDER_LABEL = 'PLACEHOLDER VISUAL';

export interface HomePillar {
  index: string;
  title: string;
  description: string;
  tags: string[];
  accent: HomeAccent;
}

export interface HomePeopleGroup {
  index: string;
  title: string;
  description: string;
  cta: string;
  to: string;
  image: string;
  imageAlt: string;
  accent: 'red' | 'neon';
}

export interface HomeCta {
  label: string;
  to: string;
}

export type HomeCodeTreatment = 'chrome' | 'outline' | 'gradient';

export interface HomeCodeCard {
  index: string;
  title: string;
  line: string;
  accent: HomeAccent;
  treatment: HomeCodeTreatment;
}

export const HOME_COPY = {
  hero: {
    index: '01',
    totalIndex: '08',
    eyebrow: 'ESPORTS \u00B7 COMMUNITY \u00B7 CREATORS',
    titleLines: ['REQUIEM', 'OF REAPERS'],
    statement: 'AN ESPORTS ORGANIZATION. A COMMUNITY. A LEGACY.',
    tagline: 'RISE BEYOND THE END.',
    primaryCta: { label: 'EXPLORE ROR', to: '/about' } satisfies HomeCta,
    secondaryCta: { label: 'JOIN THE COMMUNITY' },
    scrollCue: 'SCROLL',
    marquee: ['RISE BEYOND THE END', 'REQUIEM OF REAPERS', 'ESPORTS', 'COMMUNITY', 'CREATORS'],
  },

  manifesto: {
    eyebrow: '02 \u2014 THE IDENTITY',
    titleLines: ['MORE THAN A NAME.', 'MORE THAN A GAME.'],
    marker: 'ROR MANIFESTO',
    body: 'Requiem of Reapers represents the pursuit of competition, the strength of community and the ambition to build something beyond the game.',
    pillars: [
      {
        index: '01',
        title: 'ESPORTS',
        description: 'Competitive gaming, teams and tournaments.',
        tags: ['TEAMS', 'TOURNAMENTS', 'VALORANT'],
        accent: 'red',
      },
      {
        index: '02',
        title: 'COMMUNITY',
        description: 'A place for players and gaming enthusiasts.',
        tags: ['PLAYERS', 'EVENTS', 'SUPPORT'],
        accent: 'silver',
      },
      {
        index: '03',
        title: 'CREATORS',
        description: 'Content, streaming and gaming personalities.',
        tags: ['STREAMING', 'CONTENT', 'PERSONALITIES'],
        accent: 'neon',
      },
    ] satisfies HomePillar[],
  },

  esports: {
    eyebrow: '03 \u2014 THE COMPETITIVE DIVISION',
    titleLines: ['ENTER THE', 'BATTLEFIELD.'],
    kicker: 'OUR FIRST BATTLEFIELD.',
    game: 'VALORANT',
    gameLabel: 'FLAGSHIP DIVISION',
    description: 'Built around competition. Driven by ambition.',
    meta: [
      { label: 'DIVISION', value: '01 \u2014 FLAGSHIP' },
      { label: 'TITLE', value: 'VALORANT \u00B7 TACTICAL FPS' },
      { label: 'FOCUS', value: 'COMPETITIVE PLAY' },
    ],
    primaryCta: { label: 'EXPLORE VALORANT', to: '/esports/valorant' } satisfies HomeCta,
    secondaryCta: { label: 'ALL ESPORTS', to: '/esports' } satisfies HomeCta,
    futureLabel: 'MORE DIVISIONS TO BE ANNOUNCED',
    futureSlots: ['02 \u2014 TBA', '03 \u2014 TBA'],
  },

  people: {
    eyebrow: '04 \u2014 THE REAPERS',
    titleLines: ['THE PEOPLE', 'BEHIND THE NAME.'],
    lead: 'Competitive players and creators carry the ROR name into every match, stream and community.',
    note: 'OFFICIAL ROSTER AND CREATOR PROFILES ARE COMING SOON. THE VISUALS BELOW ARE PLACEHOLDERS.',
    groups: [
      {
        index: '01',
        title: 'COMPETITORS',
        description: 'Competitive players representing ROR.',
        cta: 'MEET OUR PLAYERS',
        to: '/esports/valorant',
        image: HOME_ASSETS.competitor,
        imageAlt: 'Esports competitor wearing a headset under red rim light \u2014 placeholder visual',
        accent: 'red',
      },
      {
        index: '02',
        title: 'CREATORS',
        description: 'Streamers and content creators representing ROR.',
        cta: 'MEET OUR CREATORS',
        to: '/creators',
        image: HOME_ASSETS.creator,
        imageAlt: 'Content creator at a studio microphone in red light \u2014 placeholder visual',
        accent: 'neon',
      },
    ] satisfies HomePeopleGroup[],
  },

  academy: {
    eyebrow: '05 \u2014 THE ACADEMY',
    titleLines: ['THE NEXT GENERATION', 'STARTS HERE.'],
    body: 'Developing talent. Building discipline. Creating opportunities.',
    description:
      'ROR Academy is the organization\u2019s intended development initiative: a future pathway for emerging competitive talent.',
    status: 'INTENDED INITIATIVE \u2014 IN DEVELOPMENT',
    cta: { label: 'EXPLORE THE ACADEMY', to: '/academy' } satisfies HomeCta,
    backdropAlt: 'Dark esports training facility with a row of gaming stations \u2014 placeholder visual',
  },

  community: {
    eyebrow: '06 \u2014 THE COMMUNITY',
    titleLines: ['FIND YOUR PLACE', 'AMONG THE REAPERS.'],
    body: 'ROR is a community as much as a competitive organization. We aim to bring gamers, competitive players and creators together in one place.',
    groups: ['GAMERS', 'COMPETITIVE PLAYERS', 'CREATORS'],
    discordLabel: 'JOIN THE COMMUNITY',
    discordPending: 'DISCORD INVITE PENDING \u2014 THIS BUTTON ACTIVATES AS SOON AS THE LINK IS PUBLISHED.',
    secondaryCta: { label: 'JOIN ROR', to: '/join' } satisfies HomeCta,
    imageLabel: 'COMMUNITY \u2014 ROR',
    imageAlt: 'Esports arena crowd under red stage lights \u2014 placeholder visual',
  },

  code: {
    eyebrow: '07 \u2014 THE CODE',
    titleLines: ['THE ROR CODE.'],
    hint: 'SCROLL TO READ',
    swipeHint: 'SWIPE TO READ',
    cards: [
      {
        index: '01',
        title: 'COMPETE',
        line: 'Show up for every match. Put discipline before ego.',
        accent: 'red',
        treatment: 'chrome',
      },
      {
        index: '02',
        title: 'CONNECT',
        line: 'No one rises alone. The community carries the name.',
        accent: 'silver',
        treatment: 'gradient',
      },
      {
        index: '03',
        title: 'CREATE',
        line: 'Turn passion into content, and content into culture.',
        accent: 'neon',
        treatment: 'outline',
      },
      {
        index: '04',
        title: 'GROW',
        line: 'Build pathways for the next generation of talent.',
        accent: 'red',
        treatment: 'chrome',
      },
      {
        index: '05',
        title: 'RISE',
        line: 'Rise beyond the end. Then raise the bar again.',
        accent: 'neon',
        treatment: 'gradient',
      },
    ] satisfies HomeCodeCard[],
  },

  join: {
    eyebrow: '08 \u2014 THE NEXT CHAPTER',
    titleLines: ['YOUR NEXT CHAPTER', 'STARTS WITH ROR.'],
    body: 'Whether you compete, create or simply share the passion for gaming, there\u2019s a place for you.',
    primaryCta: { label: 'JOIN ROR', to: '/join' } satisfies HomeCta,
    secondaryCta: { label: 'EXPLORE THE ORGANIZATION', to: '/about' } satisfies HomeCta,
  },
};
