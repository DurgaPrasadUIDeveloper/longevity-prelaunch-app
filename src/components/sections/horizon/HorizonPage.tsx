import { LenisProvider } from '@/components/layout/LenisProvider';
import { MenuProvider } from '@/components/layout/MenuProvider';
import { PageLoader } from '@/components/layout/PageLoader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { HEADER_ID, SiteHeader } from '@/components/layout/SiteHeader';
import { SiteMenu } from '@/components/layout/SiteMenu';
import { SkipLink } from '@/components/layout/SkipLink';
import { JsonLd } from '@/components/ui/JsonLd';
import { horizons } from '@/data/horizons';
import { pages } from '@/data/pages';
import { site } from '@/data/site';
import { siteGraph } from '@/lib/structured-data';
import type { HorizonPathway } from '@/types/horizon';
import { BookingBar } from './BookingBar';
import { HorizonTemplate } from './HorizonTemplate';

export type HorizonPageKey = 'horizonMen' | 'horizonWomen' | 'horizonKids';

interface HorizonPageProps {
  pathway: HorizonPathway;
  page: HorizonPageKey;
}

/** Structured data: the organisation, the site, and Home › this Horizon. */
const breadcrumb = (page: HorizonPageKey, name: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name, item: `${site.url}${pages[page].path}` },
  ],
});

/**
 * The page shell around one Horizon: loader, skip link, the header with the booking bar, the menu, the content and the
 * compact footer. Scrolling stays native here (no Lenis smoothing), as on the static Horizon page.
 */
export function HorizonPage({ pathway, page }: HorizonPageProps) {
  return (
    <>
      <JsonLd graph={[...siteGraph, breadcrumb(page, horizons[pathway.horizon].name)]} />
      <PageLoader />
      <SkipLink className="dd-skip" />
      <LenisProvider headerId={HEADER_ID} smooth={false}>
        <MenuProvider>
          <SiteHeader variant="horizon" bookingBar={<BookingBar horizon={pathway.horizon} />} />
          <SiteMenu anchorBase="/" />
          <HorizonTemplate pathway={pathway} />
          <SiteFooter variant="compact" />
        </MenuProvider>
      </LenisProvider>
    </>
  );
}
