'use client';

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import type { DropdownOption } from './Dropdown';

interface DropdownListProps {
  anchor: RefObject<HTMLButtonElement | null>;
  sheet: boolean;
  title: string;
  value: string;
  options: readonly DropdownOption[];
  onClose: (focus: boolean) => void;
  onChoose: (o: DropdownOption) => void;
}

/** Puts the list under its field, or above it near the bottom of the screen. */
function placeList(p: HTMLElement | null, b: HTMLElement | null, L: HTMLElement | null): void {
  if (!p || !b || !L) return;
  const r = b.getBoundingClientRect();
  const w = Math.max(r.width, 240);
  const below = innerHeight - r.bottom - 16;
  const need = Math.min(L.scrollHeight + 16, 360);
  const up = below < need && r.top - 16 > below;
  p.style.width = w + 'px';
  p.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px';
  p.style.maxHeight = Math.min(360, up ? r.top - 16 : below) + 'px';
  if (up) {
    p.style.top = 'auto';
    p.style.bottom = innerHeight - r.top + 6 + 'px';
  } else {
    p.style.bottom = 'auto';
    p.style.top = r.bottom + 6 + 'px';
  }
}

/** The open list of a Dropdown (under the field, or a bottom sheet on phones). */
export function DropdownList({
  anchor,
  sheet,
  title,
  value,
  options,
  onClose,
  onChoose,
}: DropdownListProps) {
  const uid = useId().replace(/:/g, '');
  const pop = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const opts = options.filter((o) => !(o.disabled && o.value === ''));
  const [act, setAct] = useState(() =>
    Math.max(
      0,
      opts.findIndex((o) => o.value === value),
    ),
  );
  const typed = useRef({ text: '', t: undefined as ReturnType<typeof setTimeout> | undefined });

  useLayoutEffect(() => {
    if (!sheet) placeList(pop.current, anchor.current, list.current);
    list.current?.focus({ preventScroll: true });
  }, [anchor, sheet]);

  useEffect(() => {
    list.current?.children[act]?.scrollIntoView({ block: 'nearest' });
  }, [act]);

  useEffect(() => {
    const away = (e: Event) => {
      const t = e.target as Node;
      if (!pop.current?.contains(t) && !anchor.current?.contains(t)) onClose(false);
    };
    const onScroll = (e: Event) => {
      if (!sheet && !pop.current?.contains(e.target as Node)) {
        if (!anchor.current?.isConnected) onClose(false);
        else placeList(pop.current, anchor.current, list.current);
      }
    };
    const onResize = () => onClose(false);
    document.addEventListener('mousedown', away, true);
    document.addEventListener('touchstart', away, true);
    addEventListener('scroll', onScroll, true);
    addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('mousedown', away, true);
      document.removeEventListener('touchstart', away, true);
      removeEventListener('scroll', onScroll, true);
      removeEventListener('resize', onResize);
    };
  }, [anchor, onClose, sheet]);

  const move = (k: number) => opts.length && setAct((k + opts.length) % opts.length);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      move(act + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      move(act - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      move(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      move(opts.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (opts[act] && !opts[act].disabled) onChoose(opts[act]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose(true);
    } else if (e.key === 'Tab') onClose(false);
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      clearTimeout(typed.current.t);
      typed.current.text += e.key.toLowerCase();
      typed.current.t = setTimeout(() => (typed.current.text = ''), 600);
      const k = opts.findIndex(
        (o, j) =>
          j !== act &&
          o.label
            .replace(/^\+\s*/, '')
            .toLowerCase()
            .startsWith(typed.current.text),
      );
      if (k >= 0) setAct(k);
    }
  };

  return (
    <>
      {sheet && <div className="dd-bg" />}
      <div ref={pop} className={`dd-pop${sheet ? ' dd-sheet' : ''}`}>
        {sheet && (
          <div className="dd-sh">
            <p>{title}</p>
            <button type="button" className="dd-x" aria-label="Close" onClick={() => onClose(true)}>
              <InlineIcon name="close" />
            </button>
          </div>
        )}
        <ul
          ref={list}
          id={`${uid}-l`}
          className="dd-list"
          role="listbox"
          tabIndex={-1}
          aria-label={title}
          aria-activedescendant={opts.length ? `${uid}-${act}` : undefined}
          onKeyDown={onKeyDown}
        >
          {opts.map((o, k) => {
            const action = o.value.startsWith('__');
            const selected = o.value === value;
            return (
              <li
                key={o.value}
                role="option"
                id={`${uid}-${k}`}
                className={[action ? 'dd-act' : '', o.disabled ? 'dis' : '', k === act ? 'act' : '']
                  .filter(Boolean)
                  .join(' ')}
                aria-selected={selected}
                aria-disabled={o.disabled || undefined}
                onClick={() => !o.disabled && onChoose(o)}
                onMouseMove={() => act !== k && setAct(k)}
              >
                {action && <InlineIcon name="add" />}
                <span>
                  {action ? o.label.replace(/^\+\s*/, '') : o.label}
                  {o.sub && <small>{o.sub}</small>}
                </span>
                {selected && <InlineIcon name="check" />}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
