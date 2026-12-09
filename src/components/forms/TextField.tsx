import type { InputHTMLAttributes, ReactNode, Ref } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: ReactNode;
  /** Extra classes on the `.fld` wrapper. */
  fieldClass?: string;
  /** Id of the `.fld` wrapper. */
  fieldId?: string;
  /** Hides the whole field. */
  fieldHidden?: boolean;
  /** Text before the input, e.g. "+91" (the `.ph` box). */
  prefix?: string;
  /** Help text under the input (`small.meta`). */
  hint?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

/** A labelled input in the booking forms' `.fld` style. */
export function TextField({
  id,
  label,
  fieldClass,
  fieldId,
  fieldHidden,
  prefix,
  hint,
  ref,
  ...input
}: TextFieldProps) {
  const el = <input id={id} ref={ref} {...input} />;
  return (
    <div className={`fld${fieldClass ? ' ' + fieldClass : ''}`} id={fieldId} hidden={fieldHidden}>
      <label htmlFor={id}>{label}</label>
      {prefix ? (
        <div className="ph">
          <span>{prefix}</span>
          {el}
        </div>
      ) : (
        el
      )}
      {hint && <small className="meta">{hint}</small>}
    </div>
  );
}
