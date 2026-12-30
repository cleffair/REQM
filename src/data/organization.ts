import type { OrganizationConfig } from '../types/organization';

/**
 * Centralized organization configuration for Requiem of Reapers (ROR).
 * All shared UI components read brand metadata and external links from here.
 *
 * IMPORTANT: Unavailable URLs remain `null` so components render a clear,
 * non-broken configurable state rather than invented links.
 */
export const ORGANIZATION: OrganizationConfig = {
  fullName: 'Requiem of Reapers',
  shortName: 'ROR',
  tagline: 'Forged in Silence. Built to Compete.',
  description:
    'An ambitious esports organization, gaming community, and creator collective built around disciplined competition and long-term talent development.',
  logoPath: '/logo/ror-logo.jpg',
  primaryGame: 'Valorant',
  discordInviteUrl: null,
  socials: [
    { id: 'discord', label: 'Discord', url: null },
    { id: 'instagram', label: 'Instagram', url: null },
    { id: 'youtube', label: 'YouTube', url: null },
    { id: 'x', label: 'X / Twitter', url: null },
  ],
  copyright: {
    startYear: 2026,
    holder: 'Requiem of Reapers (ROR)',
    notice: 'All rights reserved.',
  },
  contactEmail: null,
};

export function getCopyrightLine(): string {
  const currentYear = new Date().getFullYear();
  const { startYear, holder, notice } = ORGANIZATION.copyright;
  const yearRange = currentYear > startYear ? `${startYear}–${currentYear}` : `${startYear}`;
  return `© ${yearRange} ${holder}. ${notice}`;
}

