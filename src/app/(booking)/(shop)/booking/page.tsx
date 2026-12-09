import { BookingCatalogue } from '@/components/sections/booking/BookingCatalogue';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/booking/booking-page.css';

export const metadata = pageMetadata('booking', { robots: false });

export default function BookingPage() {
  return <BookingCatalogue />;
}
