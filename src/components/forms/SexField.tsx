import { sexLabel } from '@/lib/booking/rules';
import type { Sex } from '@/types/booking';

interface SexFieldProps {
  /** Radio group name. */
  name: string;
  value: Sex | '';
  onChange: (s: Sex) => void;
  /** The compact style (checkout guest rows). */
  compact?: boolean;
}

const SEXES: readonly Sex[] = ['m', 'f'];

/** Gender radio pair (Male / Female), required for every family member. */
export function SexField({ name, value, onChange, compact = false }: SexFieldProps) {
  return (
    <fieldset className={`sx${compact ? ' sx-c' : ''}`}>
      <legend>Gender</legend>
      <div className="sx-o">
        {SEXES.map((s) => (
          <label key={s}>
            <input
              type="radio"
              name={name}
              value={s}
              checked={value === s}
              onChange={() => onChange(s)}
            />
            <span>{sexLabel(s)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
