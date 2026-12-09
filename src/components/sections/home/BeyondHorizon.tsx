import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { SplitHeading } from '@/components/ui/SplitHeading';
import { beyond } from '@/data/home';
import { AddonCard } from './AddonCard';
import { rv } from './motionAttrs';

/** "The horizon within." DNA Decoder feature, then five optional tests in a scrolling row. */
export function BeyondHorizon() {
  return (
    <section className="da-piece da-addons" id="beyond" aria-labelledby="bh-h" data-da="3">
      <div className="bh-wrap">
        <header className="bh-head">
          <SplitHeading
            className="bh-h"
            id="bh-h"
            tabIndex={-1}
            text={beyond.title}
            dataReveal="bh"
            {...rv(0)}
          />
          <p className="bh-intro" data-bh="" {...rv(1)}>
            {beyond.intro}
          </p>
        </header>
        <article className="bh-dna" aria-labelledby="bh-dna-h">
          <ResponsiveImage
            pictureClassName="bh-dna-fig"
            src={beyond.dna.wide2560}
            srcSet={`${beyond.dna.wide1600} 1600w, ${beyond.dna.wide2560} 2560w`}
            sizes="100vw"
            width={2560}
            height={1100}
            alt=""
            sources={[
              {
                media: '(max-width: 767px)',
                srcSet: `${beyond.dna.phone640} 640w, ${beyond.dna.phone1200} 1200w`,
                sizes: '100vw',
              },
            ]}
          />
          <div className="bh-dna-copy">
            <h3 id="bh-dna-h">{beyond.dna.title}</h3>
            <p>{beyond.dna.text}</p>
          </div>
        </article>
        <div className="bh-col">
          <ol
            className="bh-list bh-list-8 bh-grid-1118"
            tabIndex={0}
            aria-label="Optional diagnostic tests"
            {...rv(0)}
          >
            {beyond.addons.map((item) => (
              <AddonCard key={item.title} item={item} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
