import { formatRecordDate, getDisplayValue } from "@/lib/candidates";
import { Link } from "@/lib/navigation";
import { PROFILE_STRINGS, SITE_STRINGS } from "@/lib/strings";
import type { Fact } from "@/lib/types";
import { ChevronRightIcon } from "./Icons";
import { OriginBadge } from "./OriginBadge";
import styles from "./FactRow.module.css";

interface FactRowProps {
  candidateSlug: string;
  fact: Fact;
}

export function FactRow({ candidateSlug, fact }: FactRowProps) {
  const displayValue = getDisplayValue(fact.value);
  const isEmpty = displayValue === SITE_STRINGS.noRecordFound;
  const isRetracted = fact.originState === "retracted";

  const valueClasses = [
    styles.value,
    isEmpty ? styles.valueEmpty : "",
    isRetracted ? styles.retractedValue : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.rowWrap}>
      <Link
        href={`/candidates/${candidateSlug}/facts/${fact.id}`}
        className={styles.rowLink}
      >
        <div className={styles.labelCol}>
          <span className={styles.label}>{fact.label}</span>
          <span className={valueClasses}>{displayValue}</span>
        </div>

        <div className={styles.rightCol}>
          <OriginBadge state={fact.originState} />
          <span className={styles.actionHint}>
            <span>{PROFILE_STRINGS.viewFactDetails}</span>
            <ChevronRightIcon />
          </span>
        </div>
      </Link>

      {fact.discrepancyNote ? (
        <div className={`${styles.extraBox} ${styles.extraWarning}`}>
          <p className={styles.extraHeading}>
            {PROFILE_STRINGS.discrepancyHeading}
          </p>
          <p className={styles.extraText}>{fact.discrepancyNote}</p>
          {fact.replyText ? (
            <p className={styles.replyText}>
              <strong>{PROFILE_STRINGS.campaignReplyHeading}:</strong>{" "}
              {fact.replyText}
            </p>
          ) : null}
        </div>
      ) : null}

      {isRetracted && fact.retractionReason ? (
        <div className={`${styles.extraBox} ${styles.extraDanger}`}>
          <p className={styles.extraHeading}>
            {PROFILE_STRINGS.retractedLabel}{" "}
            {formatRecordDate(fact.retractedAt || fact.publishedAt)}
          </p>
          <p className={styles.extraText}>{fact.retractionReason}</p>
        </div>
      ) : null}
    </div>
  );
}
