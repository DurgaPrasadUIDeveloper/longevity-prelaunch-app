'use client';

import type { ReactNode } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useBookingStore } from '@/hooks/useBookingStore';
import { useBookingUI } from '@/hooks/useBookingUI';
import { cart } from '@/lib/booking/cart';
import type { CartItemType } from '@/types/booking';

interface AddButtonProps {
  type: CartItemType;
  id: string;
  className: string;
  onAdd: () => void;
  /** Extra data attributes of the static site's button (data-t, data-st, data-x). */
  data?: Record<`data-${string}`, string>;
  children?: ReactNode;
}

/**
 * "Add to your visit". While the item is in the visit it says "Added" (with the count when added for more
 * than one guest), and a tap opens the visit instead of adding it again.
 */
export function AddButton({
  type,
  id,
  className,
  onAdd,
  data,
  children = 'Add to your visit',
}: AddButtonProps) {
  const ready = useBookingStore();
  const { openCart } = useBookingUI();
  const n = ready
    ? cart.items.filter(
        (i) => (i.type === type || (type === 'session' && i.type === 'series')) && i.id === id,
      ).length
    : 0;
  return (
    <button
      className={`${className}${n ? ' added' : ''}`}
      data-in={`${type}:${id}`}
      aria-label={
        n ? `Added to your visit${n > 1 ? ', ' + n + ' guests' : ''}. Open your visit` : undefined
      }
      onClick={() => (n ? openCart() : onAdd())}
      {...data}
    >
      {n ? (
        <>
          <InlineIcon name="check" />
          {`Added${n > 1 ? ' · ' + n : ''}`}
        </>
      ) : (
        children
      )}
    </button>
  );
}
