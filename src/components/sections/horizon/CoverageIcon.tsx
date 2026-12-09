import type { IconName } from '@/types/horizon';

interface CoverageIconProps {
  /** Material Symbols ligature ("hematology"): the text is drawn as the icon by the "Yoda Diagnostic Icons" font. */
  name: IconName;
}

/** The small icon before a covered-group heading. */
export function CoverageIcon({ name }: CoverageIconProps) {
  return (
    <span className="dd-icon dd-coverage-icon" aria-hidden="true">
      {name}
    </span>
  );
}
