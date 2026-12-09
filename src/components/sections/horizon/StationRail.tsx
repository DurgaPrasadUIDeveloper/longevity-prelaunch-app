'use client';

import { useMemo, useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { useStationScrollSpy } from '@/hooks/useStationScrollSpy';
import { stationPanelId } from '@/lib/horizon';
import type { StationBase } from '@/types/horizon';

interface StationRailProps {
  stations: readonly Pick<StationBase, 'id' | 'railLabel' | 'railIcon' | 'scanIcon' | 'title'>[];
  /** The Children's rail links name the panel they lead to (aria-controls), as on the static site. */
  withControls?: boolean;
}

/**
 * The sticky icon rail beside the stations (a horizontally scrolling row under the header on phones). Each link
 * glides to its station; the station being read is marked as the current location.
 */
export function StationRail({ stations, withControls = false }: StationRailProps) {
  const navRef = useRef<HTMLElement>(null);
  const panelIds = useMemo(() => stations.map((s) => stationPanelId(s.id)), [stations]);
  const { current, go } = useStationScrollSpy(navRef, panelIds);

  const onClick = (e: MouseEvent<HTMLAnchorElement>, index: number) => {
    e.preventDefault();
    go(index);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    const n = stations.length;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? (index + 1) % n
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? (index - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    const link = navRef.current?.children[next];
    if (link instanceof HTMLElement) link.focus({ preventScroll: true });
    go(next);
  };

  return (
    <div className="dd-station-toolbar">
      <nav aria-label="Assessment areas" className="dd-station-nav" ref={navRef}>
        {stations.map((s, index) => (
          <a
            key={s.id}
            data-station={s.id}
            href={`#${stationPanelId(s.id)}`}
            id={`station-tab-${s.id}`}
            aria-label={s.title}
            aria-controls={withControls ? stationPanelId(s.id) : undefined}
            tabIndex={0}
            aria-current={index === current ? 'location' : undefined}
            onClick={(e) => onClick(e, index)}
            onKeyDown={(e) => onKeyDown(e, index)}
          >
            <span
              className={
                s.scanIcon ? 'dd-icon dd-area-icon dd-area-icon-scan' : 'dd-icon dd-area-icon'
              }
              aria-hidden="true"
            >
              {s.railIcon}
            </span>
            <span className="dd-station-label">{s.railLabel}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
