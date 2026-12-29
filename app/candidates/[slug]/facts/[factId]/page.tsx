"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { CopyButton } from "@/components/CopyButton";
import { EmptyState } from "@/components/EmptyState";
import {
  ArrowLeftIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FlagIcon,
  PrinterIcon,
} from "@/components/Icons";
import { Notice } from "@/components/Notice";
import { OriginBadge } from "@/components/OriginBadge";
import { ShareButton } from "@/components/ShareButton";
import {
  buildCitation,
  buildFactPermalink,
  formatRecordDate,
  getDisplayValue,
  getFact,
  getFactKindLabel,
  getPairedFact,
  getTodayIsoDate,
} from "@/lib/candidates";
import { buildCorrectionLinkForFact } from "@/lib/corrections";
import { Link, updateDocumentMetadata } from "@/lib/navigation";
import {
  FACT_PAGE_STRINGS,
  PROFILE_STRINGS,
  SITE_STRINGS,
} from "@/lib/strings";
import type { Candidate, Fact, Source } from "@/lib/types";
import styles from "./page.module.css";

export const metadata = {
  title: "Fact Record",
  description:
    "View source document details, origin state, dates, citation text, and correction link for a single candidate fact.",
};

interface FactPageProps {
  slug: string;
  factId: string;
}

export default function FactPage({ slug, factId }: FactPageProps) {
  const [record, setRecord] = useState<{
    candidate: Candidate;
    fact: Fact;
    sources: Source[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloadMessage, setDownloadMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setDownloadMessage(null);
    getFact(slug, factId).then((result) => {
      if (!active) return;
      setRecord(result);
      setLoading(false);
      if (result) {
        updateDocumentMetadata({
          title: `${result.fact.label} | ${result.candidate.fullName}`,
          description: `Source details and citation for ${result.candidate.fullName}: ${result.fact.label}.`,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [slug, factId]);

  if (loading) {
    return (
      <div className={`container ${styles.page}`}>
        <div className={styles.loading}>Loading fact record...</div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className={`container ${styles.page}`}>
        <EmptyState
          title={FACT_PAGE_STRINGS.notFoundTitle}
          body={FACT_PAGE_STRINGS.notFoundBody}
          actionLabel={FACT_PAGE_STRINGS.backToCandidate}
          actionHref={`/candidates/${slug}`}
        />
      </div>
    );
  }

  const { candidate, fact, sources } = record;
  const primarySource = sources[0];
  const pairedFact = getPairedFact(candidate, fact);
  const permalink = buildFactPermalink(candidate.slug, fact.id);
  const citation = buildCitation(candidate, fact, getTodayIsoDate());
  const displayValue = getDisplayValue(fact.value);
  const isEmpty = displayValue === SITE_STRINGS.noRecordFound;
  const isRetracted = fact.originState === "retracted";

  const valueClasses = [
    styles.valueText,
    isEmpty ? styles.emptyValue : "",
    isRetracted ? styles.retractedValue : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`container ${styles.page}`}>
      <div className={`${styles.topBar} no-print`}>
        <Link href={`/candidates/${candidate.slug}`} className={styles.backLink}>
          <ArrowLeftIcon />
          <span>{FACT_PAGE_STRINGS.backToCandidate}</span>
        </Link>

        <button
          type="button"
          className={styles.printButton}
          onClick={() => window.print()}
        >
          <PrinterIcon />
          <span>{FACT_PAGE_STRINGS.printButton}</span>
        </button>
      </div>

      <header className={styles.header}>
        <div className={styles.badgeRow}>
          <OriginBadge state={fact.originState} />
        </div>
        <p className={styles.candidateName}>
          {candidate.fullName} ({candidate.partyCode}) ·{" "}
          {getFactKindLabel(fact.kind)}
        </p>
        <h1 className={styles.title}>{fact.label}</h1>
        <p className={valueClasses}>{displayValue}</p>
      </header>

      {isRetracted ? (
        <div className={styles.noticeWrap}>
          <Notice tone="danger" title={FACT_PAGE_STRINGS.retractedHeading}>
            <p>
              <strong>{FACT_PAGE_STRINGS.retractionDateLabel}:</strong>{" "}
              {formatRecordDate(fact.retractedAt || fact.publishedAt)}
            </p>
            {fact.retractionReason ? (
              <p>
                <strong>{FACT_PAGE_STRINGS.retractionReasonLabel}:</strong>{" "}
                {fact.retractionReason}
              </p>
            ) : null}
          </Notice>
        </div>
      ) : null}

      {fact.discrepancyNote ? (
        <div className={styles.noticeWrap}>
          <Notice tone="warning" title={FACT_PAGE_STRINGS.discrepancyHeading}>
            <p>{fact.discrepancyNote}</p>
            {fact.replyText ? (
              <p>
                <strong>{FACT_PAGE_STRINGS.campaignReplyHeading}:</strong>{" "}
                {fact.replyText}
              </p>
            ) : null}
            {pairedFact ? (
              <Link
                href={`/candidates/${candidate.slug}/facts/${pairedFact.id}`}
                className={styles.pairedLink}
              >
                {PROFILE_STRINGS.viewFactDetails}: {pairedFact.label}
              </Link>
            ) : null}
          </Notice>
        </div>
      ) : null}

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>{FACT_PAGE_STRINGS.detailsHeading}</h2>
        <dl className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>{FACT_PAGE_STRINGS.sourceLabel}</dt>
            <dd className={styles.detailValue}>
              {primarySource ? primarySource.title : SITE_STRINGS.noRecordFound}
            </dd>
          </div>
          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>
              {FACT_PAGE_STRINGS.publisherLabel}
            </dt>
            <dd className={styles.detailValue}>
              {primarySource
                ? primarySource.publisher
                : SITE_STRINGS.noRecordFound}
            </dd>
          </div>
          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>
              {FACT_PAGE_STRINGS.publishedLabel}
            </dt>
            <dd className={styles.detailValue}>
              {formatRecordDate(fact.publishedAt)}
            </dd>
          </div>
          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>
              {FACT_PAGE_STRINGS.validFromLabel}
            </dt>
            <dd className={styles.detailValue}>
              {fact.validFrom
                ? formatRecordDate(fact.validFrom)
                : FACT_PAGE_STRINGS.notSpecified}
            </dd>
          </div>
          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>
              {FACT_PAGE_STRINGS.validToLabel}
            </dt>
            <dd className={styles.detailValue}>
              {fact.validTo
                ? formatRecordDate(fact.validTo)
                : FACT_PAGE_STRINGS.notSpecified}
            </dd>
          </div>
          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>
              {FACT_PAGE_STRINGS.permalinkLabel}
            </dt>
            <dd className={styles.detailValue}>{permalink}</dd>
          </div>
        </dl>
      </section>

      <section className={`${styles.card} no-print`}>
        <h2 className={styles.cardTitle}>{FACT_PAGE_STRINGS.shareHeading}</h2>
        <div className={styles.shareRow}>
          <ShareButton
            text={`${candidate.fullName} | ${fact.label}: ${displayValue}`}
            url={permalink}
            label={FACT_PAGE_STRINGS.shareWhatsApp}
          />
          <CopyButton
            text={permalink}
            label={FACT_PAGE_STRINGS.copyLink}
            copiedLabel={FACT_PAGE_STRINGS.linkCopied}
          />
        </div>
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>
          {FACT_PAGE_STRINGS.sourceDocHeading}
        </h2>
        {sources.length === 0 ? (
          <p className={styles.sourceInfo}>{SITE_STRINGS.noRecordFound}</p>
        ) : (
          <ul className={styles.sourceList}>
            {sources.map((source) => (
              <li key={source.id} className={styles.sourceItem}>
                <div className={styles.sourceMeta}>
                  <p className={styles.sourceTitle}>{source.title}</p>
                  <p className={styles.sourceInfo}>
                    {source.publisher} · Captured{" "}
                    {formatRecordDate(source.capturedAt)}
                    {source.fileSize ? ` · ${source.fileSize}` : ""}
                  </p>
                </div>

                <div className={`${styles.sourceActions} no-print`}>
                  {source.url ? (
                    <Button href={source.url} variant="secondary" external>
                      <span>Open link</span>
                      <ExternalLinkIcon />
                    </Button>
                  ) : null}
                  <Button
                    variant="primary"
                    onClick={() =>
                      setDownloadMessage(FACT_PAGE_STRINGS.downloadNotice)
                    }
                  >
                    <DownloadIcon />
                    <span>{FACT_PAGE_STRINGS.downloadButton}</span>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {downloadMessage ? (
          <p className={styles.downloadNote} role="status">
            {downloadMessage}
          </p>
        ) : null}
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>{FACT_PAGE_STRINGS.citeHeading}</h2>
        <p className={styles.citeBox}>{citation}</p>
        <div className="no-print">
          <CopyButton
            text={citation}
            label={FACT_PAGE_STRINGS.copyCitation}
            copiedLabel={FACT_PAGE_STRINGS.citationCopied}
          />
        </div>
      </section>

      <div className={`${styles.reportRow} no-print`}>
        <Link
          href={buildCorrectionLinkForFact(candidate.slug, fact.id)}
          className={styles.reportLink}
        >
          <FlagIcon />
          <span>{FACT_PAGE_STRINGS.reportIssue}</span>
        </Link>
      </div>
    </div>
  );
}
