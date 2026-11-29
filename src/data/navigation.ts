/** Primary navigation (brief §11) and footer navigation. */
export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: 'The Club', href: '/the-club' },
  { label: 'Training', href: '/training' },
  { label: 'Recovery', href: '/recovery' },
  { label: 'Membership', href: '/membership' },
];

/** Header CTA default: the enquiry form on /contact. Pages that carry the form pass enquireTarget="#enquire". */
export const enquireHref = '/contact#enquire';

export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: 'Team', href: '/team' },
  { label: 'Events', href: '/training#events' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

/** Secondary "what we offer" footer links (the original index footer column, with fixed anchors I-7, I-8). */
export const offerNav: NavItem[] = [
  { label: 'Group Classes', href: '/training#classes' },
  { label: 'Personal Training', href: '/training#personal-training' },
  { label: 'Recovery Zone', href: '/recovery' },
  { label: 'Car Wash', href: '/the-club#while-you-train' },
  { label: 'Events & Challenges', href: '/training#events' },
];

export const legalNav: NavItem[] = [{ label: 'Privacy', href: '/privacy' }];
