'use client';

import { useRef } from 'react';
import { Dropdown } from '@/components/forms/Dropdown';
import { MapPicker, type MapPick } from '@/components/forms/MapPicker';
import { TextField } from '@/components/forms/TextField';
import { saveAddresses } from '@/lib/api/account';
import { addr } from '@/lib/booking/checkout';
import { afterDraw, fx } from '@/lib/booking/fx';
import { addrOk, addrs } from '@/lib/booking/rules';
import { user } from '@/lib/booking/storage';
import type { AddressFields } from '@/types/booking';

interface CollectionAddressProps {
  /** Editing the saved address (the form shows instead of the one line). */
  edit: boolean;
  setEdit: (on: boolean) => void;
}

const setAddr = (patch: Partial<AddressFields>) => {
  const u = user.get();
  user.set({ ...u, mobile: u?.mobile || '', addr: { ...u?.addr, ...patch } });
};

/**
 * The home collection address: a dropdown of the saved addresses (with "Add a new address"), one line with
 * Edit once complete, or the map and the address fields.
 */
export function CollectionAddress({ edit, setEdit }: CollectionAddressProps) {
  const box = useRef<HTMLDivElement>(null);
  const a = addr();
  const { list, def } = addrs();
  const saved = list.filter(addrOk);
  const cur = list.find((x) => x.id === def);
  const isNew = !!cur && !addrOk(cur) && !edit;

  const choose = async (v: string) => {
    const L = addrs().list.filter(addrOk);
    setEdit(false);
    if (v === '__new') {
      const id = 'a' + Date.now().toString(36);
      L.push({ id, label: `Address ${L.length + 1}`, flat: '', area: '', pin: '' });
      await saveAddresses(L, id);
      afterDraw(() => document.getElementById('ad-fl')?.focus());
    } else {
      await saveAddresses(L, v);
      afterDraw(() => fx(box.current?.querySelector('.me-sum')));
    }
  };
  const onMap = (r: MapPick) =>
    setAddr({
      lat: r.lat,
      lng: r.lng,
      ...(r.area ? { area: r.area } : {}),
      ...(r.pin ? { pin: r.pin } : {}),
    });

  const pick =
    saved.length > 0 && (saved.length > 1 || addrOk(a)) ? (
      <div className="fld ad-sel">
        <label htmlFor="ad-sel">Saved addresses</label>
        <Dropdown
          id="ad-sel"
          title="Saved addresses"
          value={isNew ? '__new' : saved.some((x) => x.id === def) ? (def as string) : saved[0].id}
          options={[
            ...saved.map((x) => ({
              value: x.id,
              label: `${x.label || 'Home'}: ${x.flat}, ${x.area}`,
            })),
            { value: '__new', label: 'Add a new address' },
          ]}
          onChange={(v) => void choose(v)}
        />
      </div>
    ) : null;

  if (addrOk(a) && !edit)
    return (
      <div className="col-addr" ref={box}>
        <p className="col-h">Collection address</p>
        {pick}
        <div className="me-sum">
          <div>
            <b>{a.flat}</b>
            <small>{`${a.area}, Hyderabad ${a.pin}${a.lat ? ' · pinned on the map' : ''}`}</small>
          </div>
          <button
            type="button"
            className="linkbtn"
            id="ad-edit"
            onClick={() => {
              setEdit(true);
              afterDraw(() => document.getElementById('ad-fl')?.focus());
            }}
          >
            Edit
          </button>
        </div>
      </div>
    );
  return (
    <div className="col-addr" ref={box}>
      <p className="col-h">
        {`${isNew ? 'New collection address' : 'Collection address'}, Hyderabad`}
        <small>Pin your building on the map, then add the flat number</small>
      </p>
      {pick}
      <div id="ad-map">
        <MapPicker start={a.lat ? a : null} onPick={onMap} />
      </div>
      <TextField
        id="ad-fl"
        data-addr="flat"
        label="Flat, building and street"
        autoComplete="address-line1"
        placeholder="Flat 402, Lake View Apartments, Road 12"
        value={a.flat || ''}
        onChange={(e) => setAddr({ flat: e.target.value })}
      />
      <div className="fld-2">
        <TextField
          id="ad-ar"
          data-addr="area"
          label="Area or locality"
          autoComplete="address-line2"
          value={a.area || ''}
          onChange={(e) => setAddr({ area: e.target.value })}
        />
        <TextField
          id="ad-pin"
          data-addr="pin"
          label="PIN code"
          inputMode="numeric"
          maxLength={6}
          autoComplete="postal-code"
          value={a.pin || ''}
          onChange={(e) => setAddr({ pin: e.target.value })}
        />
      </div>
    </div>
  );
}
