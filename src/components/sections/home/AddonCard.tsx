import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import type { AddonItem } from '@/data/home';

/** One optional genetic test: portrait photo, name, line and tag. */
export function AddonCard({ item }: { item: AddonItem }) {
  return (
    <li className="dd-addon yl-addon-card">
      <figure className="dd-addon-image" aria-hidden="true">
        <ResponsiveImage
          src={item.src640}
          srcSet={`${item.src640} 640w, ${item.src1200} 1200w`}
          sizes="(max-width: 767px) 88vw, 420px"
          width={1200}
          height={1607}
          alt=""
        />
      </figure>
      <div className="dd-addon-title">
        <h3>{item.title}</h3>
      </div>
      <div className="dd-addon-copy">
        <p>{item.text}</p>
        <div className="dd-addon-footer">
          <span className="bh-tag">{item.tag}</span>
        </div>
      </div>
    </li>
  );
}
