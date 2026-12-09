import { HorizonPage } from '@/components/sections/horizon/HorizonPage';
import { men } from '@/data/horizon/men';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('horizonMen');

export default function HorizonMenPage() {
  return <HorizonPage pathway={men} page="horizonMen" />;
}
