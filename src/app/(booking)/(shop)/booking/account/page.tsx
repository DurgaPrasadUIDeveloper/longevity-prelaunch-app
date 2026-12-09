import { Account } from '@/components/sections/booking/account/Account';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/booking/account-page.css';

export const metadata = pageMetadata('account', { robots: false });

export default function AccountPage() {
  return <Account />;
}
