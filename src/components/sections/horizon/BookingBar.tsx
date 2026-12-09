import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { formatRupees, horizons } from '@/data/horizons';
import { bookingProducts } from '@/data/horizon/products';
import type { HorizonId } from '@/types/content';
import { BookLink } from './BookLink';
import { RegularPrice } from './RegularPrice';

/**
 * The header's booking bar on the Horizon pages: the gold figure, the Horizon's name, its price with the regular
 * price struck through, and Book. A fixed bar at the foot of the screen on phones.
 */
export function BookingBar({ horizon: id }: { horizon: HorizonId }) {
  const horizon = horizons[id];
  return (
    <div className="dd-booking">
      <div className="dd-booking-product">
        <ResponsiveImage src={bookingProducts[id]} alt="" width={56} height={64} loading="eager" />
        <div>
          <span data-booking-title="">{horizon.name}</span>
          <small data-booking-meta="">
            {formatRupees(horizon.price)} <RegularPrice amount={horizon.list} variant="bar" />
          </small>
        </div>
      </div>
      <BookLink horizon={id} id="open-register-hdr" />
    </div>
  );
}
