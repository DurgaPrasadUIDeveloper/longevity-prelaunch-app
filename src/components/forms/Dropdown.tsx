'use client';

import { useCallback, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { DropdownList } from './DropdownList';

export interface DropdownOption {
  value: string;
  label: string;
  /** Second line in the list (e.g. "Female · 12 years"). */
  sub?: string;
  disabled?: boolean;
}

interface DropdownProps {
  id?: string;
  value: string;
  options: readonly DropdownOption[];
  /** The field's title (its label text), shown on the phone sheet and as the list's name. */
  title: string;
  /** The select's own accessible name, when it differs from the title. */
  ariaLabel?: string;
  onChange: (value: string) => void;
  /** Extra data attribute kept on the native select (e.g. data-bf). */
  dataAttr?: Record<`data-${string}`, string>;
}

/**
 * The custom dropdown of the booking pages: the native select stays in the page, hidden, and a button
 * opens a clean list under the field (flips up near the bottom of the screen), or a sheet from the bottom
 * on phones. Keyboard: arrows, Home, End, Enter, Escape and type-ahead. Values starting with "__" are
 * actions (e.g. "+ Add a family member") and always fire onChange.
 */
export function Dropdown({
  id,
  value,
  options,
  title,
  ariaLabel,
  onChange,
  dataAttr,
}: DropdownProps) {
  const btn = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<{ sheet: boolean } | null>(null);
  const cur = options.find((o) => o.value === value);
  const placeholder = !cur || (cur.disabled && cur.value === '');
  const name = ariaLabel || title;
  const close = useCallback((focus: boolean) => {
    setOpen(null);
    if (focus) btn.current?.focus({ preventScroll: true });
  }, []);
  const show = () => setOpen({ sheet: window.matchMedia('(max-width: 600px)').matches });

  return (
    <>
      <select
        id={id}
        className="dd-native"
        tabIndex={-1}
        aria-hidden="true"
        aria-label={ariaLabel}
        data-dd="1"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => btn.current?.focus()}
        {...dataAttr}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled} data-sub={o.sub}>
            {o.label}
          </option>
        ))}
      </select>
      <button
        ref={btn}
        type="button"
        className="dd-btn"
        aria-haspopup="listbox"
        aria-expanded={!!open}
        aria-label={`${name}: ${cur ? cur.label : 'not chosen'}`}
        onClick={() => (open ? close(true) : show())}
        onKeyDown={(e) => {
          if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className={`dd-v${placeholder ? ' ph' : ''}`}>{cur ? cur.label : ''}</span>
        <InlineIcon name="expand_more" />
      </button>
      {open &&
        createPortal(
          <DropdownList
            anchor={btn}
            sheet={open.sheet}
            title={title}
            value={value}
            options={options}
            onClose={close}
            onChoose={(o) => {
              close(true);
              if (o.value !== value || o.value.startsWith('__')) onChange(o.value);
            }}
          />,
          document.body,
        )}
    </>
  );
}
