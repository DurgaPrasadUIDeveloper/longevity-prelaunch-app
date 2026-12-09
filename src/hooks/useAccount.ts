'use client';

import { createContext, useContext } from 'react';
import type { AccountSection } from '@/data/booking/account';
import type { Booking, User } from '@/types/booking';

/** A booking step opened on the Bookings section: a time picker, or the cancel question. */
export interface OpenStep {
  ref: string;
  /** The timed item's index ('' for cancel). */
  key: string;
  kind: 'chg' | 'cancel';
  /** Opened from the overview: centred once the section shows. */
  center?: boolean;
}

/** What every account section shares (the static page kept these in module variables). */
export interface AccountApi {
  u: User;
  /** Every saved booking (mutated in place, then saved with saveAll). */
  all: Booking[];
  /** The bookings made with this mobile number. */
  mine: Booking[];
  /** Whose bookings and reports show: 'all' or a person id. */
  who: string;
  setWho: (who: string) => void;
  open: OpenStep | null;
  setOpen: (o: OpenStep | null) => void;
  /** The card-members editor on Bookings. */
  memOpen: boolean;
  setMemOpen: (on: boolean) => void;
  /** Go to a section, opening a booking step or an order there. */
  goTo: (sec: AccountSection, open?: OpenStep | null, order?: string | null) => void;
  saveAll: () => void;
  printReceipt: (b: Booking) => void;
}

export const AccountContext = createContext<AccountApi | null>(null);

export function useAccount(): AccountApi {
  const a = useContext(AccountContext);
  if (!a) throw new Error('useAccount outside the account page');
  return a;
}
