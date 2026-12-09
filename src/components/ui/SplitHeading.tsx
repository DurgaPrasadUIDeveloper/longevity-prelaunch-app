import { Fragment, type CSSProperties, type HTMLAttributes } from 'react';

type HeadingTag = 'h2' | 'h3';

interface SplitHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  text: string;
  /** Data attribute the section's reveal uses (data-cf, data-bh, data-pg). */
  dataReveal?: 'cf' | 'bh' | 'pg';
}

/**
 * A heading whose words rise in one by one (static site: home-editorial-motion.js split the text at load). Each word
 * sits in an overflow mask; the heading keeps its full text as the accessible label.
 */
export function SplitHeading({
  as: Tag = 'h2',
  text,
  className,
  dataReveal,
  ...rest
}: SplitHeadingProps) {
  const words = text.split(/\s+/).filter(Boolean);
  const data = dataReveal ? { [`data-${dataReveal}`]: '' } : {};
  return (
    <Tag
      className={className ? `${className} neo-words` : 'neo-words'}
      aria-label={text}
      {...data}
      {...rest}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="neo-word-mask" aria-hidden="true">
            <span className="neo-word" style={{ '--word-index': i } as CSSProperties}>
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
