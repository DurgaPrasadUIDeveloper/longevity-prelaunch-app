import type { SessionBanner as SessionBannerData } from '@/types/horizon';
import { CoverageIcon } from './CoverageIcon';

interface SessionBannerProps {
  banner: SessionBannerData;
}

/** Horizon for Children: "01 · One supervised posture and movement session included". */
export function SessionBanner({ banner }: SessionBannerProps) {
  return (
    <aside className="jh-session-banner" aria-labelledby="jh-session-heading">
      <span className="jh-session-number" aria-hidden="true">
        {banner.number}
      </span>
      <div>
        <h4 id="jh-session-heading">
          <CoverageIcon name={banner.icon} />
          {banner.title}
        </h4>
        <p>{banner.text}</p>
      </div>
    </aside>
  );
}
