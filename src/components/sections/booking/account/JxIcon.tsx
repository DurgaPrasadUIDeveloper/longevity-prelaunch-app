import type { ReactNode } from 'react';
import type { JxIconName } from '@/data/booking/account';

const PATHS: Record<JxIconName, ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" />
    </>
  ),
  cal: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l-1 12.5H6z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3.5h8.5L18 7v13.5H6z" />
      <path d="M14 3.5V7.5h4M9 12h6M9 15.5h6" />
    </>
  ),
  ppl: (
    <>
      <circle cx="9" cy="9" r="3.2" />
      <path d="M3 19.5c.9-3 3.2-4.6 6-4.6s5.1 1.6 6 4.6" />
      <circle cx="16.8" cy="8.2" r="2.6" />
      <path d="M16.5 13.6c2.3.2 4 1.6 4.7 4.4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.3" />
    </>
  ),
  id: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <circle cx="9" cy="11" r="2" />
      <path d="M5.8 16c.6-1.5 1.7-2.2 3.2-2.2s2.6.7 3.2 2.2M14.5 10h3.5M14.5 13.5h3.5" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6" />
      <circle cx="12" cy="16.8" r=".6" fill="currentColor" />
    </>
  ),
  out: (
    <>
      <path d="M10 4.5H5v15h5" />
      <path d="M14 8l4 4-4 4M18 12H9" />
    </>
  ),
  arr: <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />,
  ext: <path d="M7 17 17 7M9 7h8v8" />,
  dl: <path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" />,
  down: <path d="m6 9 6 6 6-6" />,
};

interface JxIconProps {
  name: JxIconName;
  /** Extra class, e.g. "ar" for the menu's hover arrow. */
  cls?: string;
}

/** The account page's line icons. */
export function JxIcon({ name, cls }: JxIconProps) {
  return (
    <svg
      className={`ic st${cls ? ' ' + cls : ''}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name]}
    </svg>
  );
}
