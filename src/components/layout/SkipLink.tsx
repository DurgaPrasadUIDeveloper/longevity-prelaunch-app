interface SkipLinkProps {
  /** Id of the main content element. */
  targetId?: string;
  /** "yl-skip" on the home page, "dd-skip" on the Horizon pages (each world's CSS styles its own). */
  className?: string;
}

/** "Skip to content" for keyboard users; visible only when focused. */
export function SkipLink({ targetId = 'main', className = 'yl-skip' }: SkipLinkProps) {
  return (
    <a className={className} href={`#${targetId}`}>
      Skip to content
    </a>
  );
}
