import { LegalPage } from '@/components/sections/legal/LegalPage';
import { legal } from '@/data/legal';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('privacy');

export default function PrivacyPolicyPage() {
  return <LegalPage doc={legal.privacy} />;
}
