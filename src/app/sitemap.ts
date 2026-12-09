import type { MetadataRoute } from 'next';
import { pages } from '@/data/pages';
import { site } from '@/data/site';

/** Every page of the site, from the same list the metadata uses. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map((page) => ({ url: new URL(page.path, site.url).toString() }));
}
