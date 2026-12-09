import type { BreastScreening as BreastScreeningData } from '@/types/horizon';
import { BriefNote } from './BriefNote';

interface BreastScreeningProps {
  screening: BreastScreeningData;
}

/** Horizon for Women: breast screening (mammography), under the Women's health block. */
export function BreastScreening({ screening }: BreastScreeningProps) {
  return (
    <div className="dd-breast-screening dd-station-supplement" data-horizon-content="female">
      <h4>{screening.title}</h4>
      <p>{screening.lead}</p>
      <ul>
        {screening.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <BriefNote>{screening.note}</BriefNote>
    </div>
  );
}
