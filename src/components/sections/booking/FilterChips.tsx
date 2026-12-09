'use client';

interface FilterChipsProps {
  id: string;
  groups: readonly { id: string; name: string }[];
  value: string;
  onChange: (id: string) => void;
}

/** "All" plus one chip per group; the list below shows only the chosen group. */
export function FilterChips({ id, groups, value, onChange }: FilterChipsProps) {
  return (
    <div className="chips" id={id}>
      {[{ id: 'all', name: 'All' }, ...groups].map((g) => (
        <button
          key={g.id}
          className={`chip ${value === g.id ? 'on' : ''}`}
          data-g={g.id}
          aria-pressed={value === g.id}
          onClick={() => onChange(g.id)}
        >
          {g.name}
        </button>
      ))}
    </div>
  );
}
