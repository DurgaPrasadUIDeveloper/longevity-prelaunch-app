import { LegalPage } from '@/components/sections/legal/LegalPage';
import { legal } from '@/data/legal';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('terms');

export default function TermsOfUsePage() {
  return <LegalPage doc={legal.terms} />;
}
