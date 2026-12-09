'use client';

import { useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useBookingUI } from '@/hooks/useBookingUI';
import { saveAddresses } from '@/lib/api/account';
import { newAddressId } from '@/lib/booking/account';
import { afterDraw } from '@/lib/booking/fx';
import { addrs, mapLink } from '@/lib/booking/rules';
import type { Address, AddressFields } from '@/types/booking';
import { AddressForm } from './AddressForm';

/** Home collection addresses: the default first, each with Edit, Use as default and Remove; Add an address. */
export function AddressesSection() {
  const { toast } = useBookingUI();
  const [edit, setEdit] = useState<string | null>(null);
  const [label, setLabel] = useState('Home');
  const { list, def } = addrs();
  const start = (id: string, l: string) => {
    setEdit(id);
    setLabel(l);
    afterDraw(() => {
      // The caret at the start, as when the static page drew the value into the HTML.
      const f = document.querySelector<HTMLInputElement>('#af-fl');
      f?.setSelectionRange(0, 0);
      f?.focus();
    });
  };
  const save = (v: AddressFields & { label: string }) => {
    let L: Address[] = list.slice();
    let d = def;
    if (edit === 'new') {
      const id = newAddressId();
      L.push({ id, ...v });
      if (!d) d = id;
    } else L = L.map((a) => (a.id === edit ? { ...a, ...v } : a));
    void saveAddresses(L, d);
    setEdit(null);
  };
  const form = (a: Partial<Address>) => (
    <AddressForm key={edit} a={a} label={label} onSave={save} onCancel={() => setEdit(null)} />
  );

  return (
    <>
      <div className="ads">
        {list
          .slice()
          .sort((x, y) => +(y.id === def) - +(x.id === def))
          .map((a) =>
            edit === a.id ? (
              <article className="ad" key={a.id}>
                <b>Edit address</b>
                {form(a)}
              </article>
            ) : (
              <article className="ad" key={a.id}>
                <div>
                  <b>{a.label || 'Home'}</b>
                  {a.id === def && <span className="pill ok">Default</span>}
                  <small>
                    {a.flat}
                    <br />
                    {`${a.area}, Hyderabad ${a.pin}`}
                  </small>
                  {a.lat && (
                    <span className="ad-pin">
                      {'Pinned on the map · '}
                      <a href={mapLink(a)} target="_blank" rel="noopener">
                        View
                      </a>
                    </span>
                  )}
                </div>
                <div className="acts">
                  <button
                    type="button"
                    className="lk"
                    data-ade={a.id}
                    onClick={() => start(a.id, a.label || 'Home')}
                  >
                    Edit
                  </button>
                  {a.id !== def && (
                    <button
                      type="button"
                      className="lk"
                      data-add={a.id}
                      onClick={() => void saveAddresses(list, a.id)}
                    >
                      Use as default
                    </button>
                  )}
                  <button
                    type="button"
                    className="lk"
                    data-adr={a.id}
                    onClick={() => {
                      void saveAddresses(
                        list.filter((y) => y !== a),
                        def === a.id ? null : def,
                      );
                      toast(`${a.label || 'Address'} address removed.`, true);
                    }}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ),
          )}
        {edit === 'new' && (
          <article className="ad">
            <b>New address</b>
            {form({})}
          </article>
        )}
      </div>
      {!list.length && !edit && (
        <p className="rp-e">
          No saved addresses yet. Add one here, or at checkout when you book a home sample
          collection.
        </p>
      )}
      {!edit && (
        <button
          type="button"
          className="btn ghost pf-add"
          id="adNew"
          onClick={() =>
            start(
              'new',
              list.some((a) => a.label === 'Home')
                ? list.some((a) => a.label === 'Work')
                  ? 'Other'
                  : 'Work'
                : 'Home',
            )
          }
        >
          <InlineIcon name="add" />
          Add an address
        </button>
      )}
    </>
  );
}
