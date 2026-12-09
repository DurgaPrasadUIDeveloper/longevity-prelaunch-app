import { getImageProps } from 'next/image';

export interface ImageSource {
  media: string;
  srcSet: string;
  sizes?: string;
}

export interface ResponsiveImageProps {
  src: string;
  /** Hand-made width variants ("a-640.webp 640w, a-1200.webp 1200w"). */
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  /** Art-directed <source>s; when given, the image is wrapped in a <picture>. */
  sources?: readonly ImageSource[];
  pictureClassName?: string;
  /** Attributes the static site carried on the <img> (e.g. data-for). */
  data?: Record<`data-${string}`, string>;
}

/**
 * Every photo on the site exists as hand-made width variants (e.g. 640/1200 or 1600/2560 webp) that the static site
 * listed in its own srcset. The image optimizer would re-encode and re-size them (different pixels, different
 * breakpoints), so next/image is used unoptimized and the authored srcset/sizes are kept: same files, same choice.
 */
export function ResponsiveImage({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  className,
  loading = 'lazy',
  fetchPriority,
  sources,
  pictureClassName,
  data,
}: ResponsiveImageProps) {
  const { props } = getImageProps({
    src,
    width,
    height,
    alt,
    className,
    loading,
    fetchPriority,
    decoding: 'async',
    unoptimized: true,
  });
  // next/image adds an inline colour for the alt text; the static site had none.
  const imgProps = { ...props, style: undefined, srcSet, sizes, ...data };

  if (!sources) {
    // eslint-disable-next-line @next/next/no-img-element -- getImageProps output; see the note above.
    return <img {...imgProps} alt={alt} />;
  }
  return (
    <picture className={pictureClassName}>
      {sources.map((s) => (
        <source key={s.media} media={s.media} srcSet={s.srcSet} sizes={s.sizes} />
      ))}
      <img {...imgProps} alt={alt} />
    </picture>
  );
}
