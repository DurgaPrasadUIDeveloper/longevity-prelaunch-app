import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

/** Crawling is allowed; indexing is controlled per page by the robots meta (see site.indexable). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', site.url).toString(),
  };
}
