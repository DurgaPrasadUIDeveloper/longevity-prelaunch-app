import type { Metadata } from 'next';
import { pages, type PageKey } from '@/data/pages';
import { site } from '@/data/site';

interface PageMetadataOptions {
  /** Pages that had no robots meta on the static site (the booking pages) keep none. */
  robots?: boolean;
}

/** The one helper that builds every page's metadata: title, description, canonical, robots and Open Graph. */
export function pageMetadata(key: PageKey, { robots = true }: PageMetadataOptions = {}): Metadata {
  const page = pages[key];
  const url = new URL(page.path, site.url).toString();
  const image = { ...site.ogImage, url: new URL(site.ogImage.url, site.url).toString() };

  return {
    metadataBase: new URL(site.url),
    title: page.title,
    description: page.description,
    ...(robots ? { robots: { index: site.indexable, follow: site.indexable } } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: site.locale,
      title: page.title,
      description: page.description,
      url,
      images: [{ ...image, secureUrl: image.url, type: 'image/jpeg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image.url],
    },
  };
}
