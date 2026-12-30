export interface SocialLinkItem {
  id: 'discord' | 'instagram' | 'youtube' | 'x';
  label: string;
  /** Keep null until the verified official URL is provided. */
  url: string | null;
}

export interface OrganizationConfig {
  fullName: string;
  shortName: string;
  tagline: string;
  description: string;
  logoPath: string;
  primaryGame: string;
  discordInviteUrl: string | null;
  socials: SocialLinkItem[];
  copyright: {
    startYear: number;
    holder: string;
    notice: string;
  };
  contactEmail: string | null;
}

/* ============================================================================
   Future Domain Types
   Prepared for upcoming divisions, rosters, creators, and editorial feeds.
   No fabricated records are seeded in this foundation phase.
   ============================================================================ */

export interface GameDivision {
  id: string;
  slug: string;
  name: string;
  status: 'active' | 'planned' | 'academy';
  description: string;
  heroImage: string | null;
  accent: 'red' | 'neon' | 'silver';
}

export interface PlayerProfile {
  id: string;
  ign: string;
  realName: string | null;
  role: string;
  gameSlug: string;
  teamId: string;
  nationality: string | null;
  photoUrl: string | null;
  bio: string | null;
  socials: Partial<Record<'x' | 'instagram' | 'youtube' | 'twitch', string>>;
  status: 'active' | 'substitute' | 'inactive';
}

export interface TeamRoster {
  id: string;
  name: string;
  gameSlug: string;
  region: string | null;
  tier: 'main' | 'academy' | 'challengers';
  players: PlayerProfile[];
  coach: string | null;
}

export interface CreatorProfile {
  id: string;
  handle: string;
  displayName: string;
  category: string;
  avatarUrl: string | null;
  bio: string | null;
  primaryPlatform: 'youtube' | 'twitch' | 'instagram' | 'x';
  socials: Partial<Record<'x' | 'instagram' | 'youtube' | 'twitch', string>>;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'esports' | 'announcement' | 'community' | 'creators' | 'academy';
  publishedAt: string;
  author: string | null;
  coverImage: string | null;
  featured: boolean;
}

