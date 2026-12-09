import type { ReactNode } from 'react';

interface TimeRowProps {
  i: number;
  title: ReactNode;
  sub: string;
  /** A second line, e.g. "During Horizon for Men: …". */
  extra?: string;
  /** A time is chosen. */
  set: boolean;
  /** The button when closed: Choose or Change. */
  action: string;
  open: boolean;
  /** Why the picker opened by itself (some guests did not fit the new window). */
  note?: string;
  onToggle: () => void;
  /** The picker, shown under the row while open. */
  children?: ReactNode;
}

/** One Horizon or session in the Times list, with its picker opening under it. */
export function TimeRow({
  i,
  title,
  sub,
  extra,
  set,
  action,
  open,
  note,
  onToggle,
  children,
}: TimeRowProps) {
  return (
    <div className="pv-row">
      <div>
        {title}
        <small className={set ? 'set' : ''}>{sub}</small>
        {extra && <small className="pv-n">{extra}</small>}
      </div>
      <button className={`btn ${open || set ? 'ghost ' : ''}sm`} data-st={i} onClick={onToggle}>
        {open ? 'Close' : action}
      </button>
      {open && note && <p className="warn pv-note">{note}</p>}
      {open && (
        <div className="pv-pick" id="stp">
          {children}
        </div>
      )}
    </div>
  );
}
