export interface NavItem {
  label: string;
  to: string;
  end?: boolean;
}

export interface FooterLinkItem {
  label: string;
  to: string | null;
  statusNote?: string;
}

export interface FooterGroup {
  heading: string;
  links: FooterLinkItem[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Esports', to: '/esports' },
  { label: 'Creators', to: '/creators' },
  { label: 'Academy', to: '/academy' },
  { label: 'News', to: '/news' },
  { label: 'Join ROR', to: '/join' },
];

export const FOOTER_NAV_GROUPS: FooterGroup[] = [
  {
    heading: 'Organization',
    links: [
      { label: 'About ROR', to: '/about' },
      { label: 'Esports', to: '/esports' },
      { label: 'Creators', to: '/creators' },
      { label: 'Academy', to: '/academy' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'News', to: '/news' },
      { label: 'Join ROR', to: '/join' },
    ],
  },
];

export const FOOTER_LEGAL_LINKS: FooterLinkItem[] = [
  { label: 'Privacy Policy', to: null, statusNote: 'Pending publication' },
  { label: 'Terms of Use', to: null, statusNote: 'Pending publication' },
];

