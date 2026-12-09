import { MembershipPanel } from './MembershipPanel';
import { NextVisitPanel } from './NextVisitPanel';
import { PersonalPanel } from './PersonalPanel';
import { RecentOrderPanel } from './RecentOrderPanel';
import { ResultsPanel } from './ResultsPanel';

/** The account overview: next visit, membership, results, recent order and personal information. */
export function AccountOverview() {
  return (
    <div className="jx-pans">
      <NextVisitPanel />
      <MembershipPanel />
      <ResultsPanel />
      <RecentOrderPanel />
      <PersonalPanel />
    </div>
  );
}
