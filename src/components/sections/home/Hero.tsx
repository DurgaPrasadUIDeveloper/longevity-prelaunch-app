import Link from 'next/link';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { SymbolIcon } from '@/components/ui/SymbolIcon';
import { hero, heroSlides } from '@/data/home';
import { HeroMotion } from './HeroMotion';
import { HeroTip } from './HeroTip';

export const HERO_ID = 'top';
const PORTRAIT = '(max-width: 767px) and (orientation: portrait)';

/** The full-screen hero: ten crossfading interior photos behind the headline, CTAs and four quick facts. */
export function Hero() {
  return (
    <div className="home-hero-track">
      <section className="hero" id={HERO_ID} aria-labelledby="hero-h" data-hero-slide="1">
        <div className="hero-film" aria-hidden="true">
          {heroSlides.map((s, i) => (
            <ResponsiveImage
              key={s.src2560}
              className={
                i === 0
                  ? 'hero-film-media hero-film-photo'
                  : `hero-film-media hero-film-photo hero-film-${i + 1}`
              }
              src={s.src2560}
              srcSet={`${s.src1600} 1600w, ${s.src2560} 2560w`}
              sizes="100vw"
              width={s.width}
              height={s.height}
              alt=""
              loading="eager"
              fetchPriority={i === 0 ? 'high' : 'low'}
              sources={[{ media: PORTRAIT, srcSet: s.portrait }]}
            />
          ))}
        </div>
        <div className="hero-film-shade" aria-hidden="true" />
        <div className="hero-inner">
          <h1 className="display" id="hero-h">
            {hero.title.before}
            <span className="hero-nb">{hero.title.nowrap}</span>
            {hero.title.after}
          </h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="hero-ctas">
            <Link className="hero-cta-primary" id="open-register" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </Link>
            <Link className="hero-assess" href={hero.assess.href}>
              {hero.assess.label}
              <SymbolIcon name="arrow" />
            </Link>
          </div>
          <div className="hero-foot">
            <p className="hero-text">{hero.footText}</p>
          </div>
        </div>
        <ul className="hero-facts" aria-label="At a glance">
          {hero.facts.slice(0, -1).map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
          <li className="hero-fact-mh">
            {hero.facts.at(-1)}
            <HeroTip label={hero.tipLabel} tipId="hero-mh-tip" heroId={HERO_ID} />
            <span className="hero-tip" id="hero-mh-tip" role="tooltip">
              {hero.tip}
            </span>
          </li>
        </ul>
        <span className="hero-tip hero-tip-phone" aria-hidden="true">
          {hero.tip}
        </span>
      </section>
      <HeroMotion heroId={HERO_ID} />
    </div>
  );
}
