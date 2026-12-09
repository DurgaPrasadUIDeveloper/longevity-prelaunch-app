import { HorizonPage } from '@/components/sections/horizon/HorizonPage';
import { women } from '@/data/horizon/women';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('horizonWomen');

export default function HorizonWomenPage() {
  return <HorizonPage pathway={women} page="horizonWomen" />;
}
