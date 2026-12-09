/**
 * Booking types. The stored shapes (cart items, user, family, bookings) are exactly the ones the static
 * site kept in localStorage, so carts and accounts saved before the move keep working.
 */
import type { HorizonId } from '@/types/content';

export type GroupId = 'oxygen' | 'light' | 'heat' | 'recovery' | 'mind';

export interface Therapy {
  id: string;
  group: GroupId;
  name: string;
  line: string;
  /** Session length in minutes. */
  min: number;
  /** Session plus room reset, in minutes (the grid step). */
  block: number;
  /** Fee in rupees before tax; null = fee on enquiry. */
  fee: number | null;
  img: string;
  /** Booked through the care team ("Enquire"), not online. */
  enq?: true;
}

export interface TherapyGroup {
  id: GroupId;
  name: string;
  line: string;
}

export type ClinGroupId = 'regen' | 'hormone' | 'skin' | 'iv';

export interface ClinGroup {
  id: ClinGroupId;
  name: string;
  line: string;
}

export interface ClinOption {
  name: string;
  /** null = fee set at consultation. */
  price: number | null;
  line: string;
}

export interface Clinical {
  id: string;
  g: ClinGroupId;
  name: string;
  line: string;
  opts: readonly ClinOption[];
}

export type TestGroupId = 'gene' | 'other';

export interface AdvancedTest {
  /** Same as the name (contains spaces); kept because saved carts use it as the item id. */
  id: string;
  g: TestGroupId;
  name: string;
  line: string;
  price: number;
  img: string;
}

export interface TestGroup {
  id: TestGroupId;
  name: string;
}

export type CardId = 'c-1' | 'c-2' | 'c-4';

export interface MemberCardTier {
  id: CardId;
  name: string;
  who: string;
  people: 1 | 2 | 4;
  price: number;
}

export type Answer = 'no' | 'yes' | 'unsure';
export type Answers = Record<string, Answer>;
export type ScreenState = 'ok' | 'mild' | 'review' | 'high' | 'pending';
/** A question and how strongly a "yes" counts: defer = high, mild = usual checks, a therapy id = high for that one. */
export type HealthQuestion = readonly [question: string, level?: 'mild' | 'defer' | 'pemf'];

export interface Day {
  /** YYYY-MM-DD */
  key: string;
  dow: string;
  d: number;
  mon: string;
}

export interface Slot {
  /** Minutes after 08:00. */
  m: number;
  label: string;
  /** Extra line under the label (Horizon slots: places left). */
  sub?: string;
  off?: boolean;
}

export interface Screen {
  id: string;
  state: ScreenState;
  answers: Record<string, Answer | undefined>;
}

interface ItemBase {
  id: string;
  name: string;
  /** Full fee in rupees. */
  price: number;
  when: string;
  /** Who it is for: 'me' or a family member id; null = not chosen yet. */
  pid?: string | null;
  guest?: string;
  guestDob?: string;
  screen?: Screen;
}

export interface HorizonItem extends ItemBase {
  type: 'horizon';
  id: HorizonId;
  unit: 'horizon';
  day: string | null;
  m: number | null;
  dur: number;
  meal: boolean;
  place?: number | null;
  /** Fasting collection start, minutes from midnight (360..540). */
  col?: number;
  colDay?: string;
  fast?: 'lounge' | 'skip';
  addr?: string;
}

export interface SessionItem extends ItemBase {
  type: 'session';
  unit: string;
  dur: number;
  day: string | null;
  m: number | null;
  auto?: boolean;
}

export interface AddonItem extends ItemBase {
  type: 'addon';
  labDay?: string;
  /** Minutes from midnight: 420 | 540 | 660 | 840 | 960. */
  labWin?: number;
  addr?: string;
}

export interface CardItem extends ItemBase {
  type: 'card';
  id: CardId;
  holders?: string[];
  holderNames?: string[];
}

export interface RequestItem extends ItemBase {
  type: 'request';
  price: 0;
  opt?: string;
  fee?: number | null;
}

/** Legacy one-off series (no longer sold; older bookings may still hold one). */
export interface SeriesItem extends ItemBase {
  type: 'series';
  unit: string;
  dur: number;
  day: string | null;
  m: number | null;
  n: number;
  valid: string;
  more?: { day: string; m: number; when?: string }[];
}

export type CartItem = HorizonItem | SessionItem | AddonItem | CardItem | RequestItem | SeriesItem;
export type CartItemType = CartItem['type'];

/** An item with a day and minute set. */
export type TimedItem = (HorizonItem | SessionItem | SeriesItem) & { day: string; m: number };

export interface AddressFields {
  flat: string;
  area: string;
  pin: string;
  lat?: number;
  lng?: number;
}

export interface Address extends AddressFields {
  id: string;
  label: string;
}

/** 'yl-user-v1' */
export interface User {
  mobile: string;
  name?: string;
  email?: string;
  addr?: Partial<AddressFields>;
  addrs?: Address[];
  addrDef?: string | null;
}

export type Sex = 'm' | 'f';

export interface FamilyMember {
  id: string;
  name: string;
  sex?: Sex | '';
  dob: string;
  mobile: string;
  guardian: string;
}

/** 'yl-family-v1' */
export interface Family {
  dob: string;
  meSex?: Sex | '';
  list: FamilyMember[];
}

/** You plus your family members, as one list (you first). */
export interface Person {
  id: string;
  name: string;
  dob: string;
  sex?: Sex | '';
  me?: true;
  mobile?: string;
  guardian?: string;
}

export type PaidItem = CartItem & { paid: number };

/** 'yl-bookings-v1' */
export interface Booking {
  ref: string;
  mobile: string;
  made: string;
  items: PaidItem[];
  total: number;
  cancelReq?: string;
  changed?: boolean;
}

/** A card bought by the signed-in mobile number in the last year. */
export type OwnedCard = CardItem & { until: Date; untilLabel: string };

/** 'yl-docs-v1': previous reports (only the name and size are kept). */
export interface UploadedDoc {
  id: string;
  pid: string;
  name: string;
  size: number;
  added: string;
}
