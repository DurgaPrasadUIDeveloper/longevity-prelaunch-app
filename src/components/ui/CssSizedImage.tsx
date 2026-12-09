interface CssSizedImageProps {
  src?: string;
  alt: string;
  className?: string;
  id?: string;
  loading?: 'lazy';
  hidden?: boolean;
}

/**
 * A booking-page photo. The booking CSS sizes these by width plus aspect-ratio; next/image's required
 * width/height attributes would become a fixed CSS height and override the aspect-ratio, so a plain <img>
 * is used, with the same attributes as the static site.
 */
export function CssSizedImage({ src, alt, className, id, loading, hidden }: CssSizedImageProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- see above: next/image would change the layout
    <img className={className} id={id} src={src} alt={alt} loading={loading} hidden={hidden} />
  );
}
