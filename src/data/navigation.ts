import { horizonList } from '@/data/horizons';
import { bookingLink, homeAnchor, routes } from '@/lib/routes';
import type { NavLink } from '@/types/content';

/** Where the home-page section anchors point: "" on the home page itself, "/" (the home route) elsewhere. */
export type AnchorBase = '' | '/';

/** A link to a home-page section, e.g. "#visit" on home and "/#visit" on the Horizon pages. */
export const sectionHref = (id: string, base: AnchorBase): string =>
  base ? homeAnchor(id) : `#${id}`;

/** Header nav (booking menu). The "Sign in" entry becomes "Account" once a guest has signed in. */
export interface HeaderNavLink extends NavLink {
  kind: 'link' | 'account' | 'visit';
}

/** On the Horizon pages the fourth item ("Your visit") is left out (an empty list item, as on the static site). */
export const headerNav: readonly HeaderNavLink[] = [
  { kind: 'link', label: 'Assessment', href: bookingLink.horizon() },
  { kind: 'link', label: 'Longevity', href: bookingLink.sessions() },
  { kind: 'account', label: 'Sign in', href: routes.account },
  { kind: 'visit', label: 'Your visit', href: routes.checkout },
];

/**
 * The menu panel's section links: the three booking links, then home-page sections. "How your visit works" is
 * listed on the home page only (as on the static site).
 */
export function menuLinks(base: AnchorBase): readonly NavLink[] {
  return [
    { label: 'Assessment', href: bookingLink.horizon() },
    { label: 'Longevity', href: bookingLink.sessions() },
    { label: 'Sign in', href: routes.account },
    ...(base ? [] : [{ label: 'How your visit works', href: sectionHref('visit', base) }]),
    { label: 'My Health', href: sectionHref('myhealth', base) },
    { label: 'About', href: sectionHref('about', base) },
    { label: 'Questions', href: sectionHref('faq', base) },
  ];
}

/** "Horizon for Men / Women / Children" (menu). */
export const horizonLinks: readonly NavLink[] = horizonList.map((h) => ({
  label: h.name,
  href: routes.horizon[h.id],
}));

/** Footer "Explore" column (home sections). */
export function footerExplore(base: AnchorBase): readonly NavLink[] {
  return [
    { label: 'The Assessment', href: sectionHref('quiet-story', base) },
    { label: 'How your visit works', href: sectionHref('visit', base) },
    { label: 'The horizon within', href: sectionHref('beyond', base) },
    { label: 'Care', href: sectionHref('care', base) },
    { label: 'Programmes', href: sectionHref('programs', base) },
    { label: 'Membership', href: sectionHref('membership', base) },
    { label: 'My Health', href: sectionHref('myhealth', base) },
    { label: 'About', href: sectionHref('about', base) },
    { label: 'Questions', href: sectionHref('faq', base) },
  ];
}

export const legalLinks: readonly NavLink[] = [
  { label: 'Privacy policy', href: routes.privacy },
  { label: 'Terms of use', href: routes.terms },
];

/** Every "Book your Horizon" button. */
export const bookHorizonCta: NavLink = { label: 'Book your Horizon', href: bookingLink.horizon() };
