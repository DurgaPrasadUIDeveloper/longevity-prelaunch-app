import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import type { RoomImage } from '@/types/horizon';

interface StationFigureProps {
  image: RoomImage;
  /** Visually hidden by the CSS; read by screen readers. */
  caption: string;
}

const ROOMS = '/assets/img/horizon-rooms-1119';

/** A station's 3:1 room photo (16:9 centre crop on phones). */
export function StationFigure({ image, caption }: StationFigureProps) {
  const src = (w: number) => `${ROOMS}/${image.file}-w3-${w}.webp?v=${image.version}`;
  return (
    <figure className="dd-station-image">
      <ResponsiveImage
        src={src(2532)}
        srcSet={`${src(1266)} 1266w, ${src(2532)} 2532w`}
        sizes="(max-width: 767px) 180vw, 100vw"
        width={2532}
        height={844}
        alt={image.alt}
        data={image.pathway ? { 'data-horizon-content': image.pathway } : undefined}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
