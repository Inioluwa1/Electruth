"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { CheckCircleIcon } from "@/components/Icons";
import { formatRecordDate } from "@/lib/candidates";
import {
  getAllCorrectionStatuses,
  getCorrectionStatus,
} from "@/lib/corrections";
import {
  CORRECTION_RECEIVED_STRINGS,
  CORRECTION_STATUS_LABELS,
} from "@/lib/strings";
import type { CorrectionStatus, CorrectionStatusRecord } from "@/lib/types";
import styles from "./page.module.css";

export const metadata = {
  title: "Correction received",
  description:
    "Your correction submission has been received and assigned a review ticket.",
};

interface CorrectionReceivedPageProps {
  ticket: string;
}

const STATUS_STYLE_MAP: Record<CorrectionStatus, string> = {
  received: styles.received,
  "in-review": styles.inReview,
  accepted: styles.accepted,
  rejected: styles.rejected,
};

export default function CorrectionReceivedPage({
  ticket,
}: CorrectionReceivedPageProps) {
  const [statusRecord, setStatusRecord] =
    useState<CorrectionStatusRecord | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);

  const normalizedTicket = decodeURIComponent(ticket).toUpperCase();
  const allStatuses = getAllCorrectionStatuses();

  const handleViewStatus = async () => {
    setLoadingStatus(true);
    try {
      const record = await getCorrectionStatus(normalizedTicket);
      setStatusRecord(record);
    } finally {
      setLoadingStatus(false);
    }
  };

  return (
    <div className={`container ${styles.page}`}>
      <section className={styles.card}>
        <span className={styles.icon} aria-hidden="true">
          <CheckCircleIcon />
        </span>
        <h1 className={styles.title}>{CORRECTION_RECEIVED_STRINGS.title}</h1>
        <p className={styles.ticketBox}>
          <span>{CORRECTION_RECEIVED_STRINGS.ticketLabel}</span>
          <span>{normalizedTicket}</span>
        </p>
        <p className={styles.notice}>
          {CORRECTION_RECEIVED_STRINGS.reviewNotice}
        </p>

        <div className={styles.actions}>
          <Button
            variant="primary"
            onClick={handleViewStatus}
            disabled={loadingStatus}
          >
            {loadingStatus
              ? CORRECTION_RECEIVED_STRINGS.checkingStatus
              : CORRECTION_RECEIVED_STRINGS.viewStatusButton}
          </Button>
          <Button href="/corrections" variant="secondary">
            {CORRECTION_RECEIVED_STRINGS.submitAnother}
          </Button>
          <Button href="/" variant="secondary">
            {CORRECTION_RECEIVED_STRINGS.backHome}
          </Button>
        </div>
      </section>

      {statusRecord ? (
        <section className={styles.statusCard} aria-live="polite">
          <h2 className={styles.statusTitle}>
            {CORRECTION_RECEIVED_STRINGS.statusHeading}
          </h2>
          <span
            className={`${styles.statusBadge} ${STATUS_STYLE_MAP[statusRecord.status]}`}
          >
            {CORRECTION_STATUS_LABELS[statusRecord.status]}
          </span>
          <dl className={styles.details}>
            <div>
              <dt className={styles.detailLabel}>
                {CORRECTION_RECEIVED_STRINGS.submittedLabel}
              </dt>
              <dd className={styles.detailValue}>
                {formatRecordDate(statusRecord.submittedAt)}
              </dd>
            </div>
            <div>
              <dt className={styles.detailLabel}>
                {CORRECTION_RECEIVED_STRINGS.updatedLabel}
              </dt>
              <dd className={styles.detailValue}>
                {formatRecordDate(statusRecord.updatedAt)}
              </dd>
            </div>
            <div>
              <dt className={styles.detailLabel}>
                {CORRECTION_RECEIVED_STRINGS.targetLabel}
              </dt>
              <dd className={styles.detailValue}>{statusRecord.targetLabel}</dd>
            </div>
            <div>
              <dt className={styles.detailLabel}>
                {CORRECTION_RECEIVED_STRINGS.noteLabel}
              </dt>
              <dd className={styles.detailValue}>{statusRecord.note}</dd>
            </div>
          </dl>
        </section>
      ) : null}

      <section className={styles.stagesCard}>
        <h2 className={styles.statusTitle}>
          {CORRECTION_RECEIVED_STRINGS.allStatusesHeading}
        </h2>
        <ul className={styles.stagesList}>
          {allStatuses.map((status) => (
            <li key={status} className={styles.stageChip}>
              {CORRECTION_STATUS_LABELS[status]}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
