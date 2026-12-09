'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { horizonList } from '@/data/horizons';
import { usePathwaySwitch } from '@/hooks/usePathwaySwitch';
import { usePhoneTabDock } from '@/hooks/usePhoneTabDock';
import { ADULT_PANEL_ID, JUNIOR_PANEL_ID, pathwayKeys } from '@/lib/horizon';
import { routes } from '@/lib/routes';
import type { HorizonId } from '@/types/content';

interface PathwayTabsProps {
  /** The Horizon of this page (its tab is selected). */
  current: HorizonId;
  /** Id of the section the tabs sit in ("Inside your assessment"). */
  sectionId: string;
}

const panelOf = (id: HorizonId) => (id === 'children' ? JUNIOR_PANEL_ID : ADULT_PANEL_ID);
const tabId = (id: HorizonId) => `horizon-tab-${pathwayKeys[id]}`;
const hrefOf = (id: HorizonId) => `${routes.horizon[id]}#stations`;

/**
 * Men / Women / Children at the top of "Inside your assessment". Each tab links to that Horizon's page (replacing the
 * history entry, as the in-place switch did), with the tab-list semantics and arrow / Home / End keys of the static
 * site. On phones the tabs dock at the foot of the screen while the section is read.
 */
export function PathwayTabs({ current, sectionId }: PathwayTabsProps) {
  const router = useRouter();
  const tabsRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const docked = usePhoneTabDock(tabsRef, spacerRef, sectionId);
  const pathwaySwitch = usePathwaySwitch(tabsRef, spacerRef);

  const onClick = (e: MouseEvent<HTMLAnchorElement>, id: HorizonId) => {
    if (id === current) {
      e.preventDefault();
      if (docked.current) pathwaySwitch.toSectionStart();
      return;
    }
    // A clicked <button> kept focus on the static page; keep it on the chosen tab across the navigation.
    pathwaySwitch.leave({ docked: docked.current, focusId: tabId(id) });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    const last = horizonList.length - 1;
    const next =
      e.key === 'ArrowRight'
        ? (index + 1) % horizonList.length
        : e.key === 'ArrowLeft'
          ? (index + last) % horizonList.length
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    const id = horizonList[next].id;
    if (id === current) {
      document.getElementById(tabId(id))?.focus({ preventScroll: true });
      return;
    }
    pathwaySwitch.leave({ docked: false, focusId: tabId(id) });
    router.replace(hrefOf(id), { scroll: false });
  };

  return (
    <>
      <div className="ht-tabs-spacer" ref={spacerRef} />
      <div aria-label="Horizon assessment" className="ht-tabs" role="tablist" ref={tabsRef}>
        {horizonList.map((h, index) => {
          const selected = h.id === current;
          // The other pathway's panel is not on this page; only point at a panel that exists.
          const controls = panelOf(h.id) === panelOf(current) ? panelOf(h.id) : undefined;
          return (
            <Link
              key={h.id}
              href={hrefOf(h.id)}
              replace
              scroll={false}
              role="tab"
              id={tabId(h.id)}
              aria-label={h.name}
              aria-controls={controls}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              data-horizon-tab={pathwayKeys[h.id]}
              onClick={(e) => onClick(e, h.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
            >
              <span className="ht-pre">Horizon for </span>
              {h.audience}
            </Link>
          );
        })}
      </div>
    </>
  );
}
