'use client';

import { useState } from 'react';
import { MapPicker } from '@/components/forms/MapPicker';
import { TextField } from '@/components/forms/TextField';
import { ADDRESS_LABELS } from '@/data/booking/account';
import { digits, isPin } from '@/lib/forms/validators';
import type { Address, AddressFields } from '@/types/booking';

interface AddressFormProps {
  /** The address being edited (empty for a new one). */
  a: Partial<Address>;
  label: string;
  onSave: (v: AddressFields & { label: string }) => void;
  onCancel: () => void;
}

/** A saved address: its name, the map and the fields. */
export function AddressForm({ a, label: label0, onSave, onCancel }: AddressFormProps) {
  const [label, setLabel] = useState(label0);
  const [flat, setFlat] = useState(a.flat || '');
  const [area, setArea] = useState(a.area || '');
  const [pin, setPin] = useState(a.pin || '');
  const [geo, setGeo] = useState<{ lat: number; lng: number } | null>(null);
  const [err, setErr] = useState('');
  const save = () => {
    const v = { label, flat: flat.trim(), area: area.trim(), pin: digits(pin), ...(geo || {}) };
    const e = !v.flat
      ? 'Add the flat, building and street.'
      : !v.area
        ? 'Add the area or locality.'
        : !isPin(v.pin)
          ? 'Add a 6-digit PIN code.'
          : '';
    if (e) return setErr(e);
    onSave(v);
  };
  return (
    <div className="ad-f">
      <div className="fam-chips ad-l" role="group" aria-label="Address name">
        {ADDRESS_LABELS.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={label === l}
            data-adl={l}
            onClick={() => setLabel(l)}
          >
            {l}
          </button>
        ))}
      </div>
      <div id="af-map">
        <MapPicker
          start={a.lat ? a : null}
          onPick={(r) => {
            setGeo({ lat: r.lat, lng: r.lng });
            if (r.area) setArea(r.area);
            if (r.pin) setPin(r.pin);
            setErr('');
          }}
        />
      </div>
      <TextField
        id="af-fl"
        label="Flat, building and street"
        autoComplete="address-line1"
        placeholder="Flat 402, Lake View Apartments, Road 12"
        value={flat}
        onChange={(e) => setFlat(e.target.value)}
      />
      <div className="fld-2">
        <TextField
          id="af-ar"
          label="Area or locality"
          autoComplete="address-line2"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <TextField
          id="af-pin"
          label="PIN code"
          inputMode="numeric"
          maxLength={6}
          autoComplete="postal-code"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
        />
      </div>
      <p className="bf-e" id="af-e" hidden={!err}>
        {err}
      </p>
      <div className="row-btns">
        <button type="button" className="btn sm" id="af-s" onClick={save}>
          Save address
        </button>
        <button type="button" className="btn ghost sm" id="af-c" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
