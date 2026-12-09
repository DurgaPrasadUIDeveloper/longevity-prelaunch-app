import type { GeneticCard as GeneticCardData } from '@/types/horizon';
import { CoverageIcon } from './CoverageIcon';

interface GeneticCardProps {
  card: GeneticCardData;
}

/** Horizon for Children: the CogniLearn genetic test and its published panel coverage. */
export function GeneticCard({ card }: GeneticCardProps) {
  return (
    <div className="jh-genetic-card">
      <h4 className="jh-assessment-subhead">{card.title}</h4>
      <ul className="jh-genetic-tests">
        {card.tests.map((test) => (
          <li key={test.label}>
            <CoverageIcon name={test.icon} />
            {test.label}
          </li>
        ))}
      </ul>
      <p className="jh-coverage-label">{card.coverageLabel}</p>
      <dl className="jh-genetic-coverage">
        {card.coverage.map((c) => (
          <div key={c.label}>
            <dt>{c.value}</dt>
            <dd>{c.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
