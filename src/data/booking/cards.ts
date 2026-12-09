import type { CardId, MemberCardTier } from '@/types/booking';

/** Membership cards: the card covers its own people only (Individual 1, Couple 2, Family 2 adults + 2 children). */
export const cards: readonly MemberCardTier[] = [
  { id: 'c-1', name: 'Individual', who: 'One person', people: 1, price: 99999 },
  { id: 'c-2', name: 'Couple', who: 'Any two people', people: 2, price: 149000 },
  { id: 'c-4', name: 'Family', who: 'Two adults and two children', people: 4, price: 199999 },
];

export const cardById = (id: string): MemberCardTier | undefined => cards.find((c) => c.id === id);

/** Who a card can be for (checkout "Card members" and the account's "Add members"). */
export const CARD_RULE: Record<CardId, string> = {
  'c-1': 'One named person. The card is theirs alone.',
  'c-2': 'Any two people. They can have different mobile numbers and are linked as your family.',
  'c-4': 'Two adults and two children aged 7 to 17.',
};
