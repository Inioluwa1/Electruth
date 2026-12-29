import { formatRecordDate } from "@/lib/candidates";
import { Link } from "@/lib/navigation";
import { SITE_STRINGS } from "@/lib/strings";
import type { Candidate } from "@/lib/types";
import { ChevronRightIcon } from "./Icons";
import { BallotStatusBadge } from "./OriginBadge";
import { SamplePhoto } from "./SamplePhoto";
import styles from "./CandidateCard.module.css";

interface CandidateCardProps {
  candidate: Candidate;
  variant?: "horizontal" | "vertical";
}

export function CandidateCard({
  candidate,
  variant = "horizontal",
}: CandidateCardProps) {
  const href = `/candidates/${candidate.slug}`;
  const reviewedText = `${SITE_STRINGS.lastReviewedPrefix} ${formatRecordDate(
    candidate.lastReviewed
  )}`;
  const roleLine = `${candidate.partyCode} · ${SITE_STRINGS.presidentialCandidateRole}`;

  if (variant === "vertical") {
    return (
      <Link href={href} className={`${styles.card} ${styles.vertical}`}>
        <div className={styles.verticalHeader}>
          <SamplePhoto
            name={candidate.fullName}
            photoUrl={candidate.photoUrl}
            size="sm"
          />
          <div className={styles.info}>
            <h3 className={styles.name}>{candidate.fullName}</h3>
            <p className={styles.roleLine}>{roleLine}</p>
          </div>
        </div>

        <div className={styles.metaRow}>
          <BallotStatusBadge status={candidate.ballotStatus} />
        </div>

        <div className={styles.verticalFooter}>
          <span className={styles.reviewed}>{reviewedText}</span>
          <span className={styles.chevron} aria-hidden="true">
            <ChevronRightIcon />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={href} className={`${styles.card} ${styles.horizontal}`}>
      <div className={styles.main}>
        <SamplePhoto
          name={candidate.fullName}
          photoUrl={candidate.photoUrl}
          size="md"
        />
        <div className={styles.info}>
          <h2 className={styles.name}>{candidate.fullName}</h2>
          <p className={styles.roleLine}>{roleLine}</p>
          <div className={styles.mobileBadges}>
            <BallotStatusBadge status={candidate.ballotStatus} />
            <span className={styles.reviewed}>{reviewedText}</span>
          </div>
        </div>
      </div>

      <div className={styles.horizontalRight}>
        <div className={styles.desktopMeta}>
          <BallotStatusBadge status={candidate.ballotStatus} />
          <span className={styles.reviewed}>{reviewedText}</span>
        </div>
        <span className={styles.chevron} aria-hidden="true">
          <ChevronRightIcon />
        </span>
      </div>
    </Link>
  );
}
