"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { FactRow } from "@/components/FactRow";
import { ArrowLeftIcon } from "@/components/Icons";
import { BallotStatusBadge } from "@/components/OriginBadge";
import { PollingBanner } from "@/components/PollingBanner";
import { SamplePhoto } from "@/components/SamplePhoto";
import { TabBar } from "@/components/TabBar";
import {
  fetchCandidates,
  formatRecordDate,
  getCandidateBySlug,
  getDisplayValue,
  getFactsForTab,
} from "@/lib/candidates";
import { Link, updateDocumentMetadata } from "@/lib/navigation";
import {
  CANDIDATE_TABS,
  PROFILE_STRINGS,
  SITE_STRINGS,
} from "@/lib/strings";
import type { Candidate, CandidateTab } from "@/lib/types";
import styles from "./page.module.css";

export async function generateStaticParams() {
  const candidates = await fetchCandidates();
  return candidates.map((candidate) => ({ slug: candidate.slug }));
}

export const metadata = {
  title: "Candidate Profile",
  description:
    "Review sourced facts, origin labels, discrepancy notes, and official records for a 2027 presidential candidate.",
};

interface CandidateProfilePageProps {
  slug: string;
}

export default function CandidateProfilePage({
  slug,
}: CandidateProfilePageProps) {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<CandidateTab>("overview");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getCandidateBySlug(slug).then((record) => {
      if (!active) return;
      setCandidate(record);
      setLoading(false);
      if (record) {
        updateDocumentMetadata({
          title: `${record.fullName} (${record.partyCode})`,
          description: `Sourced public record and key facts for ${record.fullName}, ${record.party}.`,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const visibleFacts = useMemo(() => {
    if (!candidate) return [];
    return getFactsForTab(candidate, activeTab);
  }, [candidate, activeTab]);

  if (loading) {
    return (
      <div className={`container ${styles.page}`}>
        <div className={styles.loading}>Loading candidate profile...</div>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className={`container ${styles.page}`}>
        <EmptyState
          title="Candidate record not found"
          body="We could not find a candidate profile matching that address."
          actionLabel="Browse all candidates"
          actionHref="/candidates"
        />
      </div>
    );
  }

  const aliasText =
    candidate.aliases.length > 0
      ? candidate.aliases.join(", ")
      : SITE_STRINGS.noRecordFound;

  return (
    <div className={`container ${styles.page}`}>
      <Link href="/candidates" className={styles.backLink}>
        <ArrowLeftIcon />
        <span>{PROFILE_STRINGS.backToCandidates}</span>
      </Link>

      <section className={styles.headerCard}>
        <div className={styles.headerTop}>
          <div className={styles.identity}>
            <SamplePhoto
              name={candidate.fullName}
              photoUrl={candidate.photoUrl}
              size="lg"
            />
            <div className={styles.nameGroup}>
              <h1 className={styles.name}>{candidate.fullName}</h1>
              <p className={styles.partyLine}>
                {candidate.party} ({candidate.partyCode})
              </p>
              <div className={styles.badgeRow}>
                <BallotStatusBadge status={candidate.ballotStatus} />
              </div>
            </div>
          </div>

          <div className={styles.headerActions}>
            <Button
              href={`/corrections?candidate=${encodeURIComponent(candidate.slug)}`}
              variant="secondary"
            >
              {PROFILE_STRINGS.checkRecordButton}
            </Button>
            <span className={styles.reviewed}>
              {SITE_STRINGS.lastReviewedPrefix}{" "}
              {formatRecordDate(candidate.lastReviewed)}
            </span>
          </div>
        </div>

        <dl className={styles.metaGrid}>
          <div className={styles.metaItem}>
            <dt className={styles.metaLabel}>{PROFILE_STRINGS.runningMateLabel}</dt>
            <dd className={styles.metaValue}>
              {getDisplayValue(candidate.runningMate)}
            </dd>
          </div>
          <div className={styles.metaItem}>
            <dt className={styles.metaLabel}>{PROFILE_STRINGS.partyLabel}</dt>
            <dd className={styles.metaValue}>
              {candidate.partyCode} · {candidate.party}
            </dd>
          </div>
          <div className={styles.metaItem}>
            <dt className={styles.metaLabel}>{PROFILE_STRINGS.ballotOrderLabel}</dt>
            <dd className={styles.metaValue}>#{candidate.ballotOrder}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt className={styles.metaLabel}>{PROFILE_STRINGS.aliasesLabel}</dt>
            <dd className={styles.metaValue}>{aliasText}</dd>
          </div>
        </dl>
      </section>

      <div className={styles.tabsSection}>
        <TabBar
          tabs={CANDIDATE_TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          ariaLabel="Candidate fact sections"
        />
      </div>

      <section className={styles.factsCard} aria-label={PROFILE_STRINGS.keyFactsHeading}>
        <div className={styles.factsHeader}>
          <h2 className={styles.factsTitle}>
            {PROFILE_STRINGS.keyFactsHeading}
          </h2>
        </div>

        {visibleFacts.length === 0 ? (
          <p className={styles.emptyTab}>{PROFILE_STRINGS.noFactsInTab}</p>
        ) : (
          <div>
            {visibleFacts.map((fact) => (
              <FactRow
                key={fact.id}
                candidateSlug={candidate.slug}
                fact={fact}
              />
            ))}
          </div>
        )}
      </section>

      <PollingBanner />
    </div>
  );
}
