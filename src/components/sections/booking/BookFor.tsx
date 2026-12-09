'use client';

import { Dropdown, type DropdownOption } from '@/components/forms/Dropdown';
import { useBookingUI } from '@/hooks/useBookingUI';
import { cart } from '@/lib/booking/cart';
import { ineligible, normFor, noteSex, people, person, sexLabel } from '@/lib/booking/rules';
import { ageOn } from '@/lib/booking/time';
import type { CartItem } from '@/types/booking';

interface BookForProps {
  it: CartItem;
  /** Index in the visit (data-bf). */
  i: number;
}

/** "Book for": who a visit item is for, with "+ Add a family member" (ui.js forRow / bindFor). */
export function BookFor({ it, i }: BookForProps) {
  const { addFamily } = useBookingUI();
  const bad = it.pid ? ineligible(it, person(it.pid)) : '';
  const options: DropdownOption[] = [
    ...(it.pid ? [] : [{ value: '', label: 'Choose a guest', disabled: true }]),
    ...people().map((p) => ({
      value: p.id,
      label: `${p.name}${p.me && !/^you$/i.test(p.name) ? ' (you)' : ''}`,
      sub:
        [sexLabel(p.sex), !p.me && p.dob ? ageOn(p.dob) + ' years' : '']
          .filter(Boolean)
          .join(' · ') || undefined,
    })),
    { value: '__add', label: '+ Add a family member' },
  ];
  const choose = (v: string) => {
    // The visit's own item (props stay read-only).
    const item = cart.items[i];
    if (v === '__add') {
      addFamily({
        it: item,
        onSaved: (p) => {
          item.pid = p.id;
          normFor();
          cart.emit();
        },
      });
      return;
    }
    item.pid = v;
    noteSex(item, v);
    normFor();
    cart.emit();
  };
  return (
    <div className="bf">
      <label className="bf-l">
        <span>Book for</span>
        <Dropdown
          value={it.pid || ''}
          options={options}
          title="Book for"
          ariaLabel={`Book ${it.name.replace(/[<>&"]/g, '')} for`}
          onChange={choose}
          dataAttr={{ 'data-bf': String(i) }}
        />
      </label>
      {it.type === 'horizon' && it.id === 'children' && (
        <p className="bf-n">For children aged 7 to 17, attending with a parent or guardian.</p>
      )}
      {bad && <p className="bf-e">{bad}. Choose an eligible guest.</p>}
    </div>
  );
}
