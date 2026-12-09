import { SplitHeading } from '@/components/ui/SplitHeading';
import { faq } from '@/data/home';
import { ENTRY, entryDelay } from './motionAttrs';

/** "Questions." Ten native <details> rows (height animated by HomeMotion). */
export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-h">
      <SplitHeading className="faq-h" id="faq-h" tabIndex={-1} text={faq.title} />
      <div className="faq-list">
        {faq.items.map((item, i) => (
          <details key={item.q} className="faq-item neo-enter" style={entryDelay(ENTRY.faq(i))}>
            <summary className="faq-q">
              <span>{item.q}</span>
              <span className="faq-ic" aria-hidden="true" />
            </summary>
            <div className="faq-a">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
