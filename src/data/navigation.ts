export interface NavAnchor {
  key: 'story' | 'work' | 'vision' | 'journal' | 'contact';
  href: `#${string}`;
  isAccent?: boolean;
}

export const LANDING_NAV_ITEMS: readonly NavAnchor[] = [
  { key: 'story', href: '#story' },
  { key: 'work', href: '#work' },
  { key: 'vision', href: '#vision' },
  { key: 'journal', href: '#journal' },
  { key: 'contact', href: '#contact', isAccent: true },
] as const;
