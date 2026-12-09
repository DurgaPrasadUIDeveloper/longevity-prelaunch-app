/** Shared content types used by the data files and components. */

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'instagram' | 'facebook' | 'linkedin' | 'youtube' | 'x';
  label: string;
  href: string;
}

export type HorizonId = 'men' | 'women' | 'children';
