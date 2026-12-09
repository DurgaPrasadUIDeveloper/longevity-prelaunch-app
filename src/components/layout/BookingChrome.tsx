import type { ReactNode } from 'react';
import { BookingFooter } from './BookingFooter';
import { BookingHeader } from './BookingHeader';
import { BookingMenu } from './BookingMenu';
import { BookingUIProvider } from './BookingUIProvider';
import { CrossAppBar } from './CrossAppBar';

interface BookingChromeProps {
  children: ReactNode;
}

/**
 * Body of every booking and legal page, in the static site's order: the cross-app back bar, header,
 * the page, menu panel and footer. The cart, toast, side panel and family dialog follow when first used.
 */
export function BookingChrome({ children }: BookingChromeProps) {
  return (
    <BookingUIProvider>
      <CrossAppBar />
      <BookingHeader />
      {children}
      <BookingMenu />
      <BookingFooter />
    </BookingUIProvider>
  );
}
