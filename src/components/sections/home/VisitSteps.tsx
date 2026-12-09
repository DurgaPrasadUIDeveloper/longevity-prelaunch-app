import { visit } from '@/data/home';
import { rv } from './motionAttrs';

/** "How your visit works." Six numbered steps. */
export function VisitSteps() {
  return (
    <section className="vw" id="visit" aria-labelledby="vw-h">
      <div className="vw-wrap">
        <h2 className="vw-h" id="vw-h" {...rv(0)}>
          {visit.title}
        </h2>
        <ol className="vw-list">
          {visit.steps.map((step, i) => (
            <li key={step.title} className="vw-step" {...rv(i + 1)}>
              <span className="vw-n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
