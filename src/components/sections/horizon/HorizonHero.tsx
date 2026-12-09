import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { formatRupees, horizons } from '@/data/horizons';
import type { HorizonId } from '@/types/content';
import type { HorizonHero as HorizonHeroData } from '@/types/horizon';
import { BookLink } from './BookLink';
import { HeroEffects } from './HeroEffects';
import { RegularPrice } from './RegularPrice';

interface HorizonHeroProps {
  horizon: HorizonId;
  hero: HorizonHeroData;
}

const HANDS = '/assets/img/hands';

/**
 * The Horizon hero: the wide portrait photo behind a frosted card with the title, price line, lead, Book and three
 * facts (desktop). On phones the photo starts under the title and lead, and the booking bar takes over.
 */
export function HorizonHero({ horizon, hero }: HorizonHeroProps) {
  const { price, list } = horizons[horizon];
  const wide = (w: number) => `${HANDS}/model-${hero.model}-wide-${w}.webp?v=${hero.wideVersion}`;
  return (
    <div className="dd-hero-scroll">
      <section className="dd-hero dd-wrap" aria-labelledby="diagnostics-title">
        <figure className="dd-hero-scene" aria-hidden="true">
          <ResponsiveImage
            src={wide(2560)}
            srcSet={`${wide(1600)} 1600w, ${wide(2560)} 2560w`}
            sizes="100vw"
            width={2560}
            height={1100}
            alt=""
            loading="eager"
            fetchPriority="high"
            data={{ 'data-hero-model': '' }}
            sources={[
              {
                media: '(max-width: 767px)',
                srcSet: `${HANDS}/model-${hero.model}-700.webp?v=5 700w, ${HANDS}/model-${hero.model}-1200.webp?v=2 1200w`,
                sizes: '100vw',
              },
            ]}
          />
        </figure>
        <div className="dd-hero-grid">
          <h1 id="diagnostics-title">{hero.title}</h1>
          <p className="dd-scan-price" data-scan-price="">
            {`${hero.pricePrefix} · Founding offer ${formatRupees(price)} `}
            <RegularPrice amount={list} variant="hero" />
          </p>
          <p className="dd-lead">{hero.lead}</p>
          <BookLink horizon={horizon} id="open-register-hero" />
          <dl className="dd-facts">
            {hero.facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroEffects />
      </section>
    </div>
  );
}
