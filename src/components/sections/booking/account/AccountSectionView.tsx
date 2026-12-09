import type { AccountSection } from '@/data/booking/account';
import { AddressesSection } from './AddressesSection';
import { BookingsSection } from './BookingsSection';
import { DetailsSection } from './DetailsSection';
import { FamilySection } from './FamilySection';
import { OrdersSection } from './OrdersSection';
import { ReportsSection } from './ReportsSection';

interface AccountSectionViewProps {
  cur: Exclude<AccountSection, ''>;
  openOd: string | null;
  setOpenOd: (ref: string | null) => void;
}

/** The chosen account section. */
export function AccountSectionView({ cur, openOd, setOpenOd }: AccountSectionViewProps) {
  switch (cur) {
    case 'bookings':
      return <BookingsSection />;
    case 'orders':
      return <OrdersSection openOd={openOd} setOpenOd={setOpenOd} />;
    case 'reports':
      return <ReportsSection />;
    case 'family':
      return <FamilySection />;
    case 'addresses':
      return <AddressesSection />;
    case 'details':
      return <DetailsSection />;
  }
}
