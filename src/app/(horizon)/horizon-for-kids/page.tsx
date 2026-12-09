import { HorizonPage } from '@/components/sections/horizon/HorizonPage';
import { kids } from '@/data/horizon/kids';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('horizonKids');

export default function HorizonKidsPage() {
  return <HorizonPage pathway={kids} page="horizonKids" />;
}
