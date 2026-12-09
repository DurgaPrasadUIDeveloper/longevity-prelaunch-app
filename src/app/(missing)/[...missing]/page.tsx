import { notFound } from 'next/navigation';

/** Any URL that matches no page renders the "Page not found" page with a 404 status. */
export default function MissingPage() {
  notFound();
}
