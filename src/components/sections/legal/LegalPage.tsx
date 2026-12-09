import Link from 'next/link';
import type { ReactNode } from 'react';
import type { LegalDoc, RichText } from '@/data/legal';
import { routes } from '@/lib/routes';

interface LegalPageProps {
  doc: LegalDoc;
}

/** Text with its inline links (internal ones through next/link). */
const rich = (text: RichText): ReactNode[] =>
  text.map((part, k) =>
    typeof part === 'string' ? (
      part
    ) : part.href.startsWith('/') ? (
      <Link key={k} href={part.href}>
        {part.text}
      </Link>
    ) : (
      <a key={k} href={part.href}>
        {part.text}
      </a>
    ),
  );

/** The one template of the legal pages (privacy policy, terms of use). */
export function LegalPage({ doc }: LegalPageProps) {
  return (
    <main className="wrap lg" id="main" tabIndex={-1}>
      <div className="legal-intro">
        <h1>{doc.title}</h1>
        <p className="lead">{doc.lead}</p>
        <p className="updated">{doc.updated}</p>
      </div>
      <article aria-label={doc.title}>
        {doc.sections.map((s) => (
          <section key={s.id} aria-labelledby={s.id}>
            <h2 id={s.id}>{s.title}</h2>
            <p>{rich(s.body)}</p>
          </section>
        ))}
      </article>
      <nav className="legal-next" aria-label="Related page">
        <Link href={doc.next.href}>
          {doc.next.text} <span aria-hidden="true">↗</span>
        </Link>
        <Link href={routes.home}>Back to Yoda Longevity</Link>
      </nav>
    </main>
  );
}
