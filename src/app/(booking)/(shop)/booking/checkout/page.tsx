import { Checkout } from '@/components/sections/booking/checkout/Checkout';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/booking/checkout-page.css';

export const metadata = pageMetadata('checkout', { robots: false });

export default function CheckoutPage() {
  return <Checkout />;
}
