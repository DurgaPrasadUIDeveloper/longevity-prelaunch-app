'use client';

import type { Map as LeafletMap } from 'leaflet';
import type { StyleSpecification } from 'maplibre-gl';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

export interface MapPick {
  lat: number;
  lng: number;
  area: string;
  pin: string;
}

interface MapPickerProps {
  /** Where the pin starts (a saved address), or the centre. */
  start: { lat?: number; lng?: number } | null;
  onPick: (r: MapPick) => void;
}

interface NominatimAddress {
  road?: string;
  neighbourhood?: string;
  residential?: string;
  quarter?: string;
  suburb?: string;
  city_district?: string;
  postcode?: string;
}
interface NominatimPlace {
  lat: string;
  lon: string;
  display_name: string;
  address?: NominatimAddress;
}

const CENTRE: [number, number] = [17.4344, 78.3866]; // Yoda Longevity, Inorbit Mall Road, Madhapur
const HYD = { s: 17.2, n: 17.65, w: 78.2, e: 78.75 };
const NOM = 'https://nominatim.openstreetmap.org/';
const OSM =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
// Bone and ink for OpenFreeMap's "Positron" style.
const C = {
  land: '#f7f4ee',
  water: '#e4e0d7',
  green: '#efebe2',
  built: '#f1ede5',
  bldg: '#e9e4da',
  road: '#ffffff',
  edge: '#ddd7cc',
  rail: '#d5cfc4',
  text: '#6f6a62',
  halo: '#f7f4ee',
};

const inHyd = (la: number, lo: number) => la > HYD.s && la < HYD.n && lo > HYD.w && lo < HYD.e;
const areaOf = (a: NominatimAddress = {}) =>
  [
    ...new Set(
      [a.road, a.neighbourhood || a.residential || a.quarter, a.suburb || a.city_district].filter(
        Boolean,
      ),
    ),
  ]
    .slice(0, 3)
    .join(', ');
const tidy = (s: string) =>
  [
    ...new Set(
      String(s)
        .split(', ')
        .filter(
          (p) => !/^(Ward |Greater Hyderabad|.* mandal$|.* Zone$|Telangana$|India$|\d{6}$)/.test(p),
        ),
    ),
  ]
    .slice(0, 5)
    .join(', ');
const pinOf = (a: NominatimAddress = {}) => (String(a.postcode || '').match(/\d{6}/) || [''])[0];

/** The OpenFreeMap style without shop and landmark icons, recoloured to the site's bone and ink. */
function recolour(sty: StyleSpecification): StyleSpecification {
  sty.layers = sty.layers.filter((l) => !/poi|housenumber|aeroway|ferry/i.test(l.id));
  sty.layers.forEach((l) => {
    const layer = l as {
      id: string;
      type: string;
      paint?: Record<string, unknown>;
      layout?: Record<string, unknown>;
    };
    const p = layer.paint || (layer.paint = {});
    const id = layer.id;
    if (layer.type === 'background') p['background-color'] = C.land;
    else if (layer.type === 'fill')
      p['fill-color'] = /water/.test(id)
        ? C.water
        : /park|wood|grass|landcover|green/.test(id)
          ? C.green
          : /building/.test(id)
            ? C.bldg
            : C.built;
    else if (layer.type === 'fill-extrusion') p['fill-extrusion-color'] = C.bldg;
    else if (layer.type === 'line')
      p['line-color'] = /water/.test(id)
        ? C.water
        : /rail/.test(id)
          ? C.rail
          : /casing|boundary|tunnel/.test(id)
            ? C.edge
            : C.road;
    else if (layer.type === 'symbol') {
      p['text-color'] = C.text;
      p['text-halo-color'] = C.halo;
      p['text-halo-width'] = 1.2;
      if (layer.layout && layer.layout['icon-image']) delete layer.layout['icon-image'];
    }
    if (layer.type === 'fill' && p['fill-outline-color']) p['fill-outline-color'] = C.edge;
  });
  return sty;
}

/**
 * Pick an address on a map: drop the pin on the building; the area and PIN code fill in from the map.
 * Leaflet with OpenFreeMap's vector style (MapLibre), falling back to OpenStreetMap tiles, and Nominatim
 * search (light use only, per their usage policies). The libraries load only when a map is shown.
 */
export function MapPicker({ start, onPick }: MapPickerProps) {
  const box = useRef<HTMLDivElement>(null);
  const mapEl = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const pick = useRef(onPick);
  useEffect(() => {
    pick.current = onPick;
  });
  const pinned = !!start?.lat;
  const [status, setStatus] = useState({
    t: pinned
      ? 'Pinned on the map. Move the map to change it.'
      : 'Move the map so the pin sits on your building.',
    bad: false,
  });
  const [load, setLoad] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [results, setResults] = useState<NominatimPlace[] | null>(null);
  const startAt = useRef(start);

  useEffect(() => {
    let alive = true;
    let lookT: ReturnType<typeof setTimeout> | undefined;
    let n = 0;
    const st = (t: string, bad = false) => alive && setStatus({ t, bad });
    (async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      if (!alive || !mapEl.current) return;
      setLoad('ready');
      const s = startAt.current;
      const m = L.map(mapEl.current, {
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: 'center',
        touchZoom: 'center',
      }).setView(s?.lat && s.lng ? [s.lat, s.lng] : CENTRE, s?.lat ? 17 : 14);
      map.current = m;
      const raster = () =>
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: OSM,
        }).addTo(m);
      (async () => {
        await import('maplibre-gl');
        await import('maplibre-gl/dist/maplibre-gl.css');
        await import('@maplibre/maplibre-gl-leaflet');
        const sty = (await (
          await fetch('https://tiles.openfreemap.org/styles/positron')
        ).json()) as StyleSpecification;
        if (!alive) return;
        L.maplibreGL({
          style: recolour(sty),
          attribution:
            OSM +
            ' &copy; <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a>',
        } as Parameters<typeof L.maplibreGL>[0]).addTo(m);
        mapEl.current?.classList.add('mp-gl');
      })().catch(raster);
      m.attributionControl.setPrefix(
        '<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>',
      );
      const look = async () => {
        const c = m.getCenter();
        const k = ++n;
        if (!inHyd(c.lat, c.lng))
          return st('Home collection is in Hyderabad. Move the pin inside the city.', true);
        st('Finding the address…');
        const at = { lat: +c.lat.toFixed(6), lng: +c.lng.toFixed(6) };
        try {
          const r = (await (
            await fetch(
              `${NOM}reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=en&lat=${c.lat.toFixed(6)}&lon=${c.lng.toFixed(6)}`,
            )
          ).json()) as NominatimPlace;
          if (k !== n || !alive) return;
          const area = areaOf(r.address);
          const pin = pinOf(r.address);
          st(
            area
              ? `Pinned: ${area}${pin ? ', ' + pin : ''}. Now add your flat number and building below.`
              : 'Pinned. Add the area and PIN code yourself.',
          );
          pick.current({ ...at, area, pin });
        } catch {
          if (k !== n || !alive) return;
          st('Pinned. We could not read the address here, so add the area and PIN code yourself.');
          pick.current({ ...at, area: '', pin: '' });
        }
      };
      m.on('movestart', () => mapEl.current?.classList.add('moving'));
      m.on('moveend', () => {
        mapEl.current?.classList.remove('moving');
        clearTimeout(lookT);
        lookT = setTimeout(look, 500);
      });
      setTimeout(() => m.invalidateSize(), 50);
    })().catch(() => alive && setLoad('failed'));
    return () => {
      alive = false;
      clearTimeout(lookT);
      map.current?.remove();
      map.current = null;
    };
  }, []);

  const locate = () => {
    if (!navigator.geolocation)
      return setStatus({
        t: 'This browser cannot share your location. Search or move the map instead.',
        bad: true,
      });
    setStatus({ t: 'Finding you…', bad: false });
    navigator.geolocation.getCurrentPosition(
      (p) => map.current?.setView([p.coords.latitude, p.coords.longitude], 18),
      () => setStatus({ t: 'Location is off. Search or move the map instead.', bad: true }),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const searchT = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const search = (raw: string) => {
    clearTimeout(searchT.current);
    const v = raw.trim();
    if (v.length < 3) return setResults(null);
    searchT.current = setTimeout(async () => {
      try {
        const r = (await (
          await fetch(
            `${NOM}search?format=jsonv2&limit=5&countrycodes=in&bounded=1&viewbox=${HYD.w},${HYD.n},${HYD.e},${HYD.s}&accept-language=en&q=${encodeURIComponent(v)}`,
          )
        ).json()) as NominatimPlace[];
        if (input.current?.value.trim() !== v) return;
        setResults(r);
      } catch {
        setResults(null);
      }
    }, 450);
  };
  const choose = (x: NominatimPlace) => {
    setResults(null);
    if (input.current) input.current.value = tidy(x.display_name);
    map.current?.setView([+x.lat, +x.lon], 18);
  };
  const items = () => [...(list.current?.querySelectorAll<HTMLLIElement>('[data-i]') || [])];
  const onInputKey = (e: KeyboardEvent) => {
    const li = items();
    if (e.key === 'ArrowDown' && li.length) {
      e.preventDefault();
      li[0].focus();
    }
    if (e.key === 'Escape') setResults(null);
  };
  const onListKey = (e: KeyboardEvent) => {
    const li = items();
    const i = li.indexOf(document.activeElement as HTMLLIElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      (li[i + 1] || li[i]).focus();
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      (li[i - 1] || input.current)?.focus();
    }
    if (e.key === 'Enter' && li[i]) {
      e.preventDefault();
      li[i].click();
      input.current?.focus();
    }
    if (e.key === 'Escape') {
      setResults(null);
      input.current?.focus();
    }
  };
  const failed = load === 'failed';

  return (
    <div ref={box} className="mp">
      <div className="mp-top">
        <div className="mp-s" hidden={failed}>
          <input
            ref={input}
            type="search"
            placeholder="Search your building, street or area"
            aria-label="Search for your address on the map"
            autoComplete="off"
            onChange={(e) => search(e.target.value)}
            onKeyDown={onInputKey}
            onBlur={() =>
              setTimeout(() => {
                if (!list.current?.contains(document.activeElement)) setResults(null);
              }, 150)
            }
          />
          <ul ref={list} className="mp-r" role="listbox" hidden={!results} onKeyDown={onListKey}>
            {results &&
              (results.length ? (
                results.map((x, i) => (
                  <li
                    key={i}
                    role="option"
                    aria-selected={false}
                    tabIndex={-1}
                    data-i={i}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      choose(x);
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      choose(x);
                    }}
                  >
                    {tidy(x.display_name)}
                  </li>
                ))
              ) : (
                <li className="none">No match in Hyderabad. Try a nearby landmark.</li>
              ))}
          </ul>
        </div>
        <button type="button" className="mp-loc" hidden={failed} onClick={locate}>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            <path
              d="M12 2v3M12 19v3M2 12h3M19 12h3"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          Use my location
        </button>
      </div>
      <div
        ref={mapEl}
        className="mp-map"
        role="application"
        aria-label="Map. Move the map to put the pin on your building."
      >
        <span className="mp-pin" aria-hidden="true"></span>
        {load !== 'ready' && (
          <p className="mp-load">
            {failed ? 'The map did not load. Type your address below.' : 'Loading the map…'}
          </p>
        )}
      </div>
      <p className={`mp-st${status.bad ? ' bad' : ''}`} role="status" hidden={failed}>
        {status.t}
      </p>
    </div>
  );
}
