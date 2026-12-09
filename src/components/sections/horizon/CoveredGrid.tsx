import type { CoveredGroup } from '@/types/horizon';
import { CoverageIcon } from './CoverageIcon';

interface CoveredGridProps {
  groups: readonly CoveredGroup[];
  /** Extra class (the Children's blood station: "jh-lab-groups"). */
  className?: string;
}

/** "What is covered": two columns of (icon +) heading, then a list or a short description. */
export function CoveredGrid({ groups, className }: CoveredGridProps) {
  return (
    <dl className={className ? `dd-covered-grid ${className}` : 'dd-covered-grid'}>
      {groups.map((g) => (
        <div key={g.title} data-horizon-content={g.pathway}>
          <dt>
            {g.icon && <CoverageIcon name={g.icon} />}
            {g.title}
          </dt>
          <dd>
            {g.items ? (
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              g.text
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
