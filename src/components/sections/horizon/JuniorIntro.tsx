import { formatRupees, horizons } from '@/data/horizons';
import { juniorIntro } from '@/data/horizon/kids';
import { RegularPrice } from './RegularPrice';

/** Horizon for Children: the introduction with the offer pill, and how testing is selected. */
export function JuniorIntro() {
  const { price, list } = horizons.children;
  return (
    <>
      <div className="jh-intro">
        <div>
          <h3>{juniorIntro.title}</h3>
          <p>{juniorIntro.text}</p>
        </div>
        <div className="jh-offer">
          <strong>{formatRupees(price)}</strong> <RegularPrice amount={list} variant="pill" />
        </div>
      </div>
      <p className="jh-selection-note">{juniorIntro.selectionNote}</p>
    </>
  );
}
