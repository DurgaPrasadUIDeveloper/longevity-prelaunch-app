import type { ReactNode } from 'react';

interface CheckoutStepProps {
  id: string;
  n: number;
  title: string;
  /** Which step is open (1 to 4). */
  step: number;
  /** One-line summary once done; undefined leaves the summary out. */
  sum?: ReactNode;
  /** Reopen a finished step from its header. */
  onEdit?: () => void;
  /** Id of the body (step 1 mounts the sign-in there). */
  bodyId?: string;
  children?: ReactNode;
}

/** One checkout step: numbered header with its summary and Edit, then the body (open only when current). */
export function CheckoutStep({
  id,
  n,
  title,
  step,
  sum,
  onEdit,
  bodyId,
  children,
}: CheckoutStepProps) {
  return (
    <section className={`step${step === n ? ' on' : step > n ? ' done' : ''}`} id={id}>
      <div className="sh">
        <span className="n">{n}</span>
        <h2>{title}</h2>
        {sum !== undefined && (
          <span className="sum" id={`${id}sum`}>
            {sum}
          </span>
        )}
        {onEdit && (
          <button type="button" className="edit" data-go={n} onClick={onEdit}>
            Edit
          </button>
        )}
      </div>
      <div className="bd" id={bodyId}>
        {children}
      </div>
    </section>
  );
}
