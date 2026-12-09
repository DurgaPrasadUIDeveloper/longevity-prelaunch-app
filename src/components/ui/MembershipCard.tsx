import { Wordmark } from '@/components/ui/Wordmark';
import type { CardId } from '@/types/booking';

interface MembershipCardProps {
  /** Card id (c-1, c-2, c-4); picks the card colour. */
  id: CardId;
  /** Tier name printed on the card ("Individual"). */
  name: string;
  /** Second line on the card. */
  label?: string;
}

/** The YODA membership card artwork (`.pcard`): sheen layer, wordmark, tier name. Decorative. */
export function MembershipCard({ id, name, label = 'Member' }: MembershipCardProps) {
  return (
    <div className={`pcard ${id}`} aria-hidden="true">
      <span className="uv" />
      <Wordmark />
      <div className="t">
        <span>{name}</span>
        <span>{label}</span>
      </div>
    </div>
  );
}
