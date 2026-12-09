import type { HorizonId } from '@/types/content';

/** The value the Horizon pages' CSS keys on (`body[data-horizon-pathway]`), one per Horizon. */
export type PathwayKey = 'male' | 'female' | 'junior';

/** A Material Symbols ligature drawn by the "Yoda Diagnostic Icons" font (the text is the icon). */
export type IconName = string;

/** One entry of a "what is covered" grid: (icon +) heading, then a list or a short description. */
export interface CoveredGroup {
  /** Ligature icon before the heading; none on the plain pathway-health entries. */
  icon?: IconName;
  title: string;
  items?: readonly string[];
  text?: string;
  /** A pathway-specific block (kept as `data-horizon-content`, which the CSS reads on one photo). */
  pathway?: PathwayKey;
}

/** A 3:1 room photo (`/assets/img/horizon-rooms-1119/{file}-w3-{1266,2532}.webp?v=`). */
export interface RoomImage {
  file: string;
  version: number;
  alt: string;
  /** Set on the per-pathway photos (Men's and Women's ECG, CPET and CT rooms). */
  pathway?: PathwayKey;
}

/** A brief note under a station's grid. */
export interface StationNote {
  text: string;
  pathway?: PathwayKey;
}

/** Fields every station has: its rail link and its panel heading and photo. */
export interface StationBase {
  /** `station-{id}` is the panel id and the address hash. */
  id: string;
  /** Short rail label. The rail link's aria-label is the panel title. */
  railLabel: string;
  railIcon: IconName;
  /** The CT rail icon comes from the separate "Yoda Scan Icon" font. */
  scanIcon?: boolean;
  title: string;
  overview: string;
  image: RoomImage;
  figcaption: string;
}

/** A Men / Women station. */
export interface AdultStation extends StationBase {
  groups: readonly CoveredGroup[];
  note: string;
}

/** What one adult pathway changes in the shared stations. */
export interface AdultOverrides {
  /** Station photos that differ (by station id). */
  images?: Readonly<Record<string, RoomImage>>;
  /** Extra groups appended to a station's grid. */
  extraGroups?: Readonly<Record<string, readonly CoveredGroup[]>>;
  /** Extra notes after a station's note. */
  extraNotes?: Readonly<Record<string, readonly StationNote[]>>;
}

/** Breast screening, shown under the Women's health block. */
export interface BreastScreening {
  title: string;
  lead: string;
  items: readonly string[];
  note: string;
}

/** The cream "Men's health" / "Women's health" block above the adult stations. */
export interface PathwayHealth {
  headingId: string;
  title: string;
  items: readonly CoveredGroup[];
  note?: StationNote;
  breastScreening?: BreastScreening;
}

/** The Children's genetic assessment card (CogniLearn). */
export interface GeneticCard {
  title: string;
  tests: readonly { icon: IconName; label: string }[];
  coverageLabel: string;
  coverage: readonly { value: string; label: string }[];
}

/** A note with one external link in the middle (kept exactly as on the static site). */
export interface LinkedNote {
  before: string;
  link: { label: string; href: string };
  after: string;
}

/** The "01 · One supervised session" banner in the Children's growth station. */
export interface SessionBanner {
  number: string;
  icon: IconName;
  title: string;
  text: string;
}

/** A Children's station. `kind` picks the body layout. */
export type JuniorStation = StationBase &
  (
    | { kind: 'labs'; groups: readonly CoveredGroup[]; note: string }
    | { kind: 'genetics'; card: GeneticCard; note: LinkedNote }
    | { kind: 'grid'; groups: readonly CoveredGroup[]; note: string; banner?: SessionBanner }
  );

/** The hero: title, price line, lead, facts and the photo. */
export interface HorizonHero {
  title: string;
  /** Text before the price on the price line ("About 150 minutes", "Ages 7 to 17"). */
  pricePrefix: string;
  lead: string;
  facts: readonly { term: string; detail: string }[];
  /** `/assets/img/hands/model-{who}-…` */
  model: string;
  /** Cache-busters of the wide photos (the phone crops share theirs). */
  wideVersion: number;
}

/** Everything one Horizon page renders. */
export interface HorizonPathway {
  key: PathwayKey;
  horizon: HorizonId;
  hero: HorizonHero;
  /** Men and Women share one panel; Children has its own. */
  panel: { kind: 'adult'; health: PathwayHealth; overrides: AdultOverrides } | { kind: 'junior' };
  /** "From results to a plan." is shown to adults only. */
  showNextStep: boolean;
}
