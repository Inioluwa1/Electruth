import { getBallotStatusLabel, getOriginLabel } from "@/lib/candidates";
import { SITE_STRINGS } from "@/lib/strings";
import type { BallotStatus, OriginState } from "@/lib/types";
import styles from "./OriginBadge.module.css";

interface OriginBadgeProps {
  state: OriginState;
}

const ORIGIN_CLASS_MAP: Record<OriginState, string> = {
  "official-record": styles.officialRecord,
  "self-declared": styles.selfDeclared,
  "campaign-claim": styles.campaignClaim,
  disputed: styles.disputed,
  retracted: styles.retracted,
};

export function OriginBadge({ state }: OriginBadgeProps) {
  return (
    <span className={`${styles.badge} ${ORIGIN_CLASS_MAP[state]}`}>
      {getOriginLabel(state)}
    </span>
  );
}

interface BallotStatusBadgeProps {
  status: BallotStatus;
}

const STATUS_CLASS_MAP: Record<BallotStatus, string> = {
  cleared: styles.officialRecord,
  substituted: styles.disputed,
  withdrawn: styles.neutral,
  disqualified: styles.retracted,
};

export function BallotStatusBadge({ status }: BallotStatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${STATUS_CLASS_MAP[status]}`}>
      {SITE_STRINGS.ballotStatusPrefix} {getBallotStatusLabel(status)}
    </span>
  );
}

interface SampleDataBadgeProps {
  label?: string;
}

export function SampleDataBadge({
  label = SITE_STRINGS.sampleDataBadge,
}: SampleDataBadgeProps) {
  return <span className={`${styles.badge} ${styles.neutral}`}>{label}</span>;
}
