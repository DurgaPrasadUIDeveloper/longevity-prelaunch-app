'use client';

import { Fragment, useEffect, useRef } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useBookingUI } from '@/hooks/useBookingUI';
import { cart, cartList } from '@/lib/booking/cart';
import { colFix, forable, normFor } from '@/lib/booking/rules';
import { clock, dayLabel, firstKey, gone, hzWin, label, mealTxt } from '@/lib/booking/time';
import { therapyById } from '@/data/booking/therapies';
import type { CartItem, HorizonItem } from '@/types/booking';
import { BookFor } from './BookFor';
import { CartLinePrice } from './CartLinePrice';
import { HorizonPicker } from './HorizonPicker';
import { SlotPicker } from './SlotPicker';

interface CartListProps {
  /** Checkout summary: compact lines with who each is for (no Book for, no Change). */
  withFor?: boolean;
}

interface Entry {
  it: CartItem;
  i: number;
}

const clean = (s: string) => s.replace(/[<>&"]/g, '');

/** What a line says under its name. */
function sub(it: CartItem): string {
  switch (it.type) {
    case 'session':
      return it.day && it.m != null ? label(it.m) : '';
    case 'series':
      return `${label(it.m ?? 0)} · first of ${it.n} · valid ${it.valid}`;
    case 'horizon':
      return it.day && it.m != null
        ? `${hzWin(it.m)}${it.place ? ' · place ' + it.place : ''}${it.meal ? ' · ' + mealTxt(it.m) : ''}${it.col != null ? ` · home collection ${clock(it.col)} AM` : ''}`
        : '';
    case 'addon':
      return it.labWin != null && it.when ? it.when : 'Home collection · window chosen at checkout';
    default:
      return it.when || '';
  }
}

/** Day groups sorted by time; add-on tests follow their Horizon; then undated, cards and requests. */
function groupsOf(all: Entry[]): [string, Entry[]][] {
  const H = all.filter((x) => x.it.type === 'horizon' && x.it.day);
  const byDay: Record<string, Entry[]> = {};
  all
    .filter(
      (x) =>
        (x.it.type === 'session' || x.it.type === 'series' || x.it.type === 'horizon') &&
        'day' in x.it &&
        x.it.day,
    )
    .forEach((x) => {
      const d = (x.it as HorizonItem).day as string;
      (byDay[d] = byDay[d] || []).push(x);
    });
  const mOf = (x: Entry) => ('m' in x.it ? (x.it.m ?? 0) : 0);
  Object.values(byDay).forEach((g) => g.sort((a, b) => mOf(a) - mOf(b)));
  const loose: Entry[] = [];
  all
    .filter((x) => x.it.type === 'addon')
    .forEach((x) => {
      const h =
        H.find((y) => x.it.guest && y.it.guest === x.it.guest) ||
        H.slice().sort((a, b) => {
          const A = a.it as HorizonItem;
          const B = b.it as HorizonItem;
          return `${A.day}${A.m}`.localeCompare(`${B.day}${B.m}`);
        })[0];
      if (!h) {
        loose.push(x);
        return;
      }
      const g = byDay[(h.it as HorizonItem).day as string];
      let k = g.indexOf(h) + 1;
      while (g[k] && g[k].it.type === 'addon') k++;
      g.splice(k, 0, x);
    });
  const groups: [string, Entry[]][] = Object.keys(byDay)
    .sort()
    .map((d) => [dayLabel(d), byDay[d]]);
  if (loose.length) groups.push(['Tests', loose]);
  const undated = all.filter(
    (x) => (x.it.type === 'session' || x.it.type === 'horizon') && !x.it.day,
  );
  if (undated.length) groups.push(['Date and time chosen at checkout', undated]);
  const cd = all.filter((x) => x.it.type === 'card');
  if (cd.length) groups.push(['Membership', cd]);
  const rq = all.filter((x) => x.it.type === 'request');
  if (rq.length) groups.push(['Requests · we call you', rq]);
  return groups;
}

/**
 * The visit list, grouped by day and sorted by time, used by the cart and the checkout summary. Each
 * timed line can be changed in place; Remove offers Undo; notes sit on the line they are about.
 */
export function CartList({ withFor = false }: CartListProps) {
  const { toast } = useBookingUI();
  const pick = useRef<HTMLDivElement>(null);
  const edit = cartList.edit;
  useEffect(() => {
    if (edit == null) return;
    const raf = requestAnimationFrame(() =>
      pick.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }),
    );
    return () => cancelAnimationFrame(raf);
  }, [edit]);

  // Fill in who each item is for (in memory; saved with the next change), as every redraw did.
  normFor();
  const all = cart.items.map((it, i) => ({ it, i }));
  const slots = cart.slots();
  const opt = withFor ? 'choose who in step 2' : 'you choose who at checkout';

  const note = (it: CartItem): string => {
    const day = 'day' in it ? it.day : null;
    const m = 'm' in it ? it.m : null;
    if (day && m != null && (day < firstKey() || gone(day, m)))
      return 'This time has passed. Choose a new time.';
    if (cart.notCovered(it)) {
      const c = cart.cardInfo();
      return `Full price: your ${c?.name} covers ${c?.people === 1 ? 'one person' : c?.people + ' people'}.`;
    }
    if (day != null && m != null && 'dur' in it) {
      // Only a real clash for the same guest (or one not chosen yet). A session in the guest's own
      // Horizon from 90 minutes after arrival is allowed.
      const same = (x: CartItem) => !it.pid || !x.pid || x.pid === it.pid;
      const okHz = (x: CartItem & { m: number }) =>
        x.type === 'horizon' && it.type !== 'horizon' && m >= x.m + 90;
      const o = slots.find(
        (x) =>
          x !== it &&
          same(x) &&
          !okHz(x) &&
          x.day === day &&
          m < x.m + x.dur &&
          x.m < m + it.dur &&
          (x.m < m || (x.m === m && cart.items.indexOf(x) < cart.items.indexOf(it))),
      );
      if (o && it.pid && o.pid)
        return `Same time as ${o.name}${it.guest ? ' for ' + clean(it.guest) : ''}. Change one of the times.`;
      if (o) return `Same time as ${o.name}. Fine for another guest, ${opt}.`;
    }
    return '';
  };

  const remove = (i: number) => {
    cartList.endEdit();
    cartList.setUndo({ it: cart.items[i], i });
    cart.remove(i);
  };
  const undo = () => {
    cartList.endEdit();
    const u = cartList.undo;
    if (!u) return;
    cartList.undo = null;
    cart.items.splice(Math.min(u.i, cart.items.length), 0, u.it);
    cart.emit();
  };
  const dup = (i: number) => {
    const c = JSON.parse(JSON.stringify(cart.items[i])) as CartItem & Record<string, unknown>;
    ['day', 'm', 'place', 'col', 'addr', 'screen', 'guest', 'more'].forEach((k) => delete c[k]);
    c.pid = null;
    if (c.type === 'session' || c.type === 'horizon') {
      c.day = null;
      c.m = null;
      c.when =
        c.type === 'horizon'
          ? 'Date and arrival time chosen at checkout'
          : 'Time chosen at checkout';
    }
    cart.items.splice(i + 1, 0, c);
    normFor();
    cart.emit();
    toast(`${c.name} added for another guest. Choose who it is for.`);
  };

  const picker = (it: CartItem) => {
    const done = (day: string, m: number) => {
      if (it.type !== 'horizon' && it.type !== 'session' && it.type !== 'series') return;
      Object.assign(it, {
        day,
        m,
        when:
          it.type === 'horizon'
            ? `${dayLabel(day)}, ${hzWin(m)} · place ${it.place}${it.meal ? ' · ' + mealTxt(m) : ''}`
            : it.type === 'series'
              ? `First session ${dayLabel(day)}, ${label(m)} · ${it.n - 1} more to book within ${it.valid}`
              : `${dayLabel(day)}, ${label(m)}`,
      });
      if (it.type === 'horizon') colFix(it);
      cartList.edit = null;
      cart.emit();
    };
    if (it.type === 'horizon')
      return (
        <HorizonPicker
          it={it}
          others={cart.items.filter((x): x is HorizonItem => x !== it && x.type === 'horizon')}
          onPick={(day, m, place) => {
            it.place = place;
            done(day, m);
          }}
        />
      );
    const t = therapyById(it.id);
    if (!t) return null;
    return (
      <SlotPicker
        therapy={t}
        cta="Use this time"
        day={'day' in it ? it.day : null}
        self={it}
        onPick={done}
      />
    );
  };

  const u = cartList.undo;
  return (
    <>
      {u && (
        <div className="undo">
          <span>{`${u.it.name} removed.`}</span>
          <button type="button" className="rm" onClick={undo}>
            Undo
          </button>
        </div>
      )}
      {groupsOf(all).map(([h, g]) => (
        <div key={h} className="cg">
          <h4>{h}</h4>
          {g.map(({ it, i }) => {
            const n = note(it);
            const noteEl = n ? (
              <p className="ci-note">
                <InlineIcon name="info" />
                <span>{n}</span>
              </p>
            ) : null;
            if (withFor) {
              const tm =
                it.type === 'horizon'
                  ? it.day && it.m != null
                    ? hzWin(it.m)
                    : 'Time at checkout'
                  : it.type === 'session' || it.type === 'series'
                    ? it.day && it.m != null
                      ? label(it.m)
                      : 'Time at checkout'
                    : sub(it);
              return (
                <div key={i} className="ci ci-s">
                  <div>
                    <span className="ci-n">{it.name}</span>
                    <small>
                      {[tm, it.guest && it.type !== 'card' ? clean(it.guest) : '']
                        .filter(Boolean)
                        .join(' · ')}
                    </small>
                  </div>
                  <div className="cp">
                    <CartLinePrice it={it} />
                    <button
                      type="button"
                      className="ci-x"
                      aria-label={`Remove ${it.name}`}
                      onClick={() => remove(i)}
                    >
                      <InlineIcon name="close" />
                    </button>
                  </div>
                  {noteEl}
                </div>
              );
            }
            const st = sub(it);
            const fa = forable(it);
            const chg =
              ((it.type === 'session' || it.type === 'horizon') && !!it.day) ||
              it.type === 'series';
            const open = edit === i;
            return (
              <Fragment key={i}>
                <div className="ci">
                  <div>
                    <span className="ci-n">{it.name}</span>
                    {st && <small>{st}</small>}
                  </div>
                  <div className="cp">
                    <CartLinePrice it={it} />
                  </div>
                  {fa && <BookFor it={it} i={i} />}
                  {noteEl}
                  <span className="ci-a">
                    {fa && (
                      <button type="button" className="bf-dup" onClick={() => dup(i)}>
                        <InlineIcon name="add" />
                        Add for another guest
                      </button>
                    )}
                    <span className="ci-ar">
                      {chg && (
                        <button
                          type="button"
                          className="rm"
                          onClick={() => {
                            cartList.edit = null;
                            cartList.setEdit(open ? null : i);
                          }}
                        >
                          {open ? 'Keep this time' : 'Change'}
                        </button>
                      )}
                      <button type="button" className="rm" onClick={() => remove(i)}>
                        Remove
                      </button>
                    </span>
                  </span>
                </div>
                {open && (
                  <div ref={pick} className="ci-pick">
                    {picker(it)}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      ))}
    </>
  );
}
