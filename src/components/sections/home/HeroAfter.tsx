import Link from 'next/link';
import { hero } from '@/data/home';

/** Phones: the hero's sub-line, Horizon link and facts, set on their own below the photo. */
export function HeroAfter() {
  return (
    <section className="hero-after" aria-label="At a glance">
      <p className="ha-sub">{hero.sub}</p>
      <Link className="ha-assess" href={hero.assess.href}>
        {hero.assess.label}
      </Link>
      <ul className="ha-facts">
        {hero.facts.slice(0, -1).map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
        <li>
          {hero.facts.at(-1)}
          <span className="ha-note">{hero.tip}</span>
        </li>
      </ul>
    </section>
  );
}
