'use client';

import Link from 'next/link';
import type { MouseEvent } from 'react';
import { Wordmark } from '@/components/ui/Wordmark';
import { useSiteMenu } from '@/hooks/useSiteMenu';
import { useSiteScroll } from '@/hooks/useSiteScroll';
import { homeAnchor } from '@/lib/routes';

interface HeaderLogoProps {
  /** On the home page the logo glides back to the top; elsewhere it links to the home page. */
  onHome: boolean;
  /** The copy in the menu panel's top row (closes the menu first). */
  inMenu?: boolean;
}

const LABEL = 'Yoda Longevity, back to home';

/** The animated wordmark link in the header (and its copy in the menu). */
export function HeaderLogo({ onHome, inMenu = false }: HeaderLogoProps) {
  const { header, scrollToY } = useSiteScroll();
  const menu = useSiteMenu();
  const className = inMenu ? 'hdr-logo mnav-logo' : 'hdr-logo';

  if (!onHome) {
    return (
      <Link className={className} href={homeAnchor('top')} aria-label={LABEL}>
        <Wordmark withTitle />
      </Link>
    );
  }

  const toTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const go = () => {
      history.replaceState(null, '', location.pathname + location.search);
      header.travel(0);
      scrollToY(0);
    };
    if (inMenu) menu.close(go);
    else go();
  };

  return (
    <a className={className} href="#top" aria-label={LABEL} onClick={toTop}>
      <Wordmark withTitle />
    </a>
  );
}
