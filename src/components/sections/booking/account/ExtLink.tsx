import type { ReactNode } from 'react';
import { seenReports } from '@/lib/booking/storage';

interface ExtLinkProps {
  href: string;
  cls: string;
  children: ReactNode;
  /** Report keys ("ref:index") marked as opened on click. */
  seen?: string;
}

/** A link into My Health, in a new tab. */
export function ExtLink({ href, cls, children, seen }: ExtLinkProps) {
  return (
    <a
      className={cls}
      href={href}
      target="_blank"
      rel="noopener"
      data-seen={seen}
      onClick={
        seen ? () => setTimeout(() => seenReports.add(seen.split(' ').filter(Boolean))) : undefined
      }
    >
      {children}
      <span className="sr">, opens My Health in a new tab</span>
    </a>
  );
}
