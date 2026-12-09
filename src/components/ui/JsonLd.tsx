import { jsonLd } from '@/lib/structured-data';

interface JsonLdProps {
  graph: readonly object[];
}

/** Structured data for search engines, as a JSON-LD script. */
export function JsonLd({ graph }: JsonLdProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />;
}
