import type { ReactNode } from 'react';

interface CatalogueGroupProps {
  id: string;
  name: string;
  line?: string;
  /** The chip filter: hidden unless "All" or this group is chosen. */
  hidden: boolean;
  children: ReactNode;
}

/** One group of rows on a booking tab (heading and line, then its rows). */
export function CatalogueGroup({ id, name, line, hidden, children }: CatalogueGroupProps) {
  return (
    <section className="grp" data-g={id} hidden={hidden}>
      <div className="g2">
        <h3>{name}</h3>
        {line != null && <p>{line}</p>}
      </div>
      {children}
    </section>
  );
}
