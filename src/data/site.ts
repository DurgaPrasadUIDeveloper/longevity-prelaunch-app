import type { SocialLink } from '@/types/content';

/** Facts about Yoda Longevity used across every page. Written once; rendered everywhere. */
export const site = {
  name: 'Yoda Longevity',
  tagline: 'A place where time and ageing slow down.',
  group: 'Part of Yoda Diagnostics.',
  copyright: '© 2026 Yoda Longevity',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://yoda-longevity.netlify.app',
  /** Prelaunch: every page is noindex, nofollow, as on the static site. Set to true at launch. */
  indexable: false,
  locale: 'en_IN',
  address: {
    street: 'Inorbit Mall Road',
    locality: 'Madhapur',
    city: 'Hyderabad',
    postalCode: '500081',
    country: 'IN',
    /** One-line form used in the menus. */
    short: 'Inorbit Mall Road, Madhapur, Hyderabad',
  },
  email: 'info@yodalongevity.com',
  phone: { href: 'tel:+919135353535', label: '+91 9135 353 535' },
  ogImage: {
    // The file is not in the repo yet (it is missing on the static site too).
    url: '/assets/brand/og-still-horizon-1200x630.jpg',
    width: 1200,
    height: 630,
    alt: 'The Yoda Longevity glass logo with a line of light passing through it',
  },
} as const;

export const socialLinks: readonly SocialLink[] = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/yodalongevity/' },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61596539710185',
  },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/yodalongevity/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@yodalongevity' },
  { id: 'x', label: 'X', href: 'https://x.com/yodalongevity' },
];
