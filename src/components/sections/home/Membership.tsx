import Link from 'next/link';
import { MembershipCard } from '@/components/ui/MembershipCard';
import { SlIcon } from '@/components/ui/SlIcon';
import { membership } from '@/data/home';
import { CardTilt } from './CardTilt';

/** "One card. A year of Yoda." The three membership cards, each linking to the booking page. */
export function Membership() {
  return (
    <section className="hmem" id="membership" aria-labelledby="hmem-h">
      <div className="hmem-wrap">
        <header className="hmem-head">
          <p className="hmem-k">{membership.kicker}</p>
          <h2 className="hmem-h" id="hmem-h" tabIndex={-1}>
            {membership.title}
          </h2>
          <p className="hmem-intro">{membership.intro}</p>
        </header>
        <ul className="hmem-tiers">
          {membership.tiers.map((tier) => (
            <li key={tier.id} className="hmem-tier">
              <Link className="hmem-a" href={membership.href} aria-label={tier.ariaLabel}>
                <MembershipCard id={tier.id} name={tier.name} />
                <div className="hmem-row" aria-hidden="true">
                  <span className="hmem-n">{tier.name}</span>
                  <span className="hmem-p">{tier.price}</span>
                  <span className="hmem-w">{tier.who}</span>
                  <span className="hmem-go">
                    {membership.choose}
                    <SlIcon name="arrow_forward" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="hmem-note">{membership.note}</p>
      </div>
      <CardTilt selector=".hmem .pcard" />
    </section>
  );
}
