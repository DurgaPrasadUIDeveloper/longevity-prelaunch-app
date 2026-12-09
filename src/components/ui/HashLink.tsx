'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps, MouseEvent } from 'react';

type HashLinkProps = ComponentProps<typeof Link> & { href: string };

/**
 * next/link for links with a #hash. On the page they point to, the hash is set natively, so the page's
 * hash routing (#sessions/hbot, #bookings) hears a hashchange as it did on the static site; elsewhere it
 * is an ordinary client navigation.
 */
export function HashLink({ href, onClick, ...rest }: HashLinkProps) {
  const pathname = usePathname();
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
      return;
    const url = new URL(href, location.href);
    if (url.pathname === pathname && url.search === location.search && url.hash) {
      e.preventDefault();
      if (location.hash === url.hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
      else location.hash = url.hash;
    }
  };
  return <Link href={href} onClick={click} {...rest} />;
}
