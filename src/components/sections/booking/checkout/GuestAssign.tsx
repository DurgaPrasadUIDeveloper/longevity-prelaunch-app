'use client';

import { useRef, useState } from 'react';
import { cart } from '@/lib/booking/cart';
import { afterDraw, flashRow, fx } from '@/lib/booking/fx';
import { assignTo } from '@/lib/booking/checkout';
import { fits, forable, normFor, person } from '@/lib/booking/rules';
import { GuestRow } from './GuestRow';

interface GuestAssignProps {
  /** Redraw the details step (your details fold once complete). */
  redraw: () => void;
}

/**
 * Who each item is for: one line per item with the person's pill; tap it for the people as chips (those
 * who are not the right age, or already have a Horizon, cannot be chosen). Once everyone is chosen the
 * guests fold into one line with Edit.
 */
export function GuestAssign({ redraw }: GuestAssignProps) {
  const box = useRef<HTMLDivElement>(null);
  const [newFor, setNewFor] = useState<number | null>(null);
  const [whoOpen, setWhoOpen] = useState<number | null>(null);
  const [edit, setEdit] = useState(false);
  const rows = cart.items.map((it, i) => ({ it, i })).filter(({ it }) => forable(it));
  const allSet =
    rows.length > 0 &&
    !edit &&
    whoOpen == null &&
    newFor == null &&
    rows.every(({ it }) => it.pid && person(it.pid) && fits(it, person(it.pid)));

  const changed = (i: number | null) => {
    setNewFor(null);
    setWhoOpen(null);
    normFor();
    cart.emit();
    redraw();
    if (i != null) afterDraw(() => flashRow(`[data-wo="${i}"]`, box.current));
  };

  if (allSet) {
    const nm = (pid: string | null | undefined) => {
      const p = person(pid);
      return p?.me ? 'You' : p?.name || '';
    };
    return (
      <div id="assign" ref={box}>
        <p className="sub-h">Guests</p>
        <div className="me-sum gs-sum">
          <div>
            <b>{[...new Set(rows.map(({ it }) => nm(it.pid)))].join(', ')}</b>
            <small>{rows.map(({ it }) => `${it.name}: ${nm(it.pid)}`).join(' · ')}</small>
          </div>
          <button
            type="button"
            className="linkbtn"
            id="gs-edit"
            onClick={() => {
              setEdit(true);
              afterDraw(() => fx(box.current));
            }}
          >
            Edit
          </button>
        </div>
      </div>
    );
  }
  return (
    <div id="assign" ref={box}>
      {rows.length > 0 && (
        <>
          <p className="sub-h">Guests</p>
          {rows.map(({ it, i }) => (
            <GuestRow
              key={i}
              it={it}
              i={i}
              open={whoOpen === i || !it.pid || newFor === i}
              adding={newFor === i}
              onToggle={() => {
                const next = whoOpen === i ? null : i;
                setWhoOpen(next);
                setNewFor(null);
                if (next != null)
                  afterDraw(() =>
                    fx(
                      box.current
                        ?.querySelector(`[data-wo="${i}"]`)
                        ?.closest('.who-r')
                        ?.querySelector('.who-c'),
                    ),
                  );
              }}
              onPick={(pid) => {
                assignTo(i, pid);
                setEdit(false);
                changed(i);
              }}
              onNew={() => {
                setNewFor(newFor === i ? null : i);
                afterDraw(() => {
                  fx(box.current?.querySelector('.who-new'));
                  document.getElementById('nn')?.focus();
                });
              }}
              onAdded={(pid) => {
                assignTo(i, pid);
                changed(null);
              }}
            />
          ))}
          {edit && (
            <div className="gs-done">
              <button
                type="button"
                className="linkbtn"
                id="gs-done"
                onClick={() => {
                  setEdit(false);
                  setWhoOpen(null);
                  setNewFor(null);
                }}
              >
                Done
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
