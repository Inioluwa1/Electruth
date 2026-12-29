"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { CandidateCard } from "@/components/CandidateCard";
import { PollingBanner } from "@/components/PollingBanner";
import { PopularSearches } from "@/components/PopularSearches";
import { SearchBar } from "@/components/SearchBar";
import { TrustCard } from "@/components/TrustCard";
import {
  fetchCandidates,
  getPopularSearches,
  getRandomCandidates,
} from "@/lib/candidates";
import { useRouter } from "@/lib/navigation";
import { HOME_STRINGS, SITE_STRINGS } from "@/lib/strings";
import type { Candidate } from "@/lib/types";
import styles from "./page.module.css";

export const metadata = {
  title: SITE_STRINGS.brandName,
  description:
    "Know the record. Check the source. Read sourced, citable records for the 2027 Nigerian presidential candidates.",
};

export default function HomePage() {
  const router = useRouter();
  const [previewCandidates, setPreviewCandidates] = useState<Candidate[]>([]);
  const [popularTerms, setPopularTerms] = useState<string[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let active = true;
    fetchCandidates().then((list) => {
      if (!active) return;
      setPreviewCandidates(getRandomCandidates(list, 3));
      setPopularTerms(getPopularSearches(list, 4));
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      router.push("/candidates");
      return;
    }
    router.push(`/candidates?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.flagStripes} aria-hidden="true">
          <div className={styles.stripeGreen} />
          <div className={styles.stripeWhite} />
          <div className={styles.stripeGreen} />
        </div>

        <div className="container">
          <div className={styles.heroInner}>
            <h1 className={styles.heroTitle}>
              {HOME_STRINGS.heroTitleLine1}
              <span className={styles.heroTitleAccent}>
                {HOME_STRINGS.heroTitleLine2}
              </span>
            </h1>

            <p className={styles.heroSubtitle}>{HOME_STRINGS.heroSubtitle}</p>

            <div className={styles.searchWrap}>
              <SearchBar
                value={query}
                onChange={setQuery}
                onSubmit={handleSearch}
                label={HOME_STRINGS.searchPlaceholder}
                placeholder={HOME_STRINGS.searchPlaceholder}
                buttonLabel={HOME_STRINGS.searchButton}
                size="large"
              />
              <PopularSearches items={popularTerms} onSelect={handleSearch} />
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{HOME_STRINGS.trustHeading}</h2>
        </div>
        <div className={styles.trustGrid}>
          {HOME_STRINGS.trustCards.map((card) => (
            <TrustCard
              key={card.id}
              iconId={card.id}
              title={card.title}
              body={card.body}
            />
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>
              {HOME_STRINGS.candidatesHeading}
            </h2>
            <p className={styles.sectionIntro}>
              {HOME_STRINGS.candidatesIntro}
            </p>
          </div>
        </div>

        <div className={styles.candidatesGrid}>
          {previewCandidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              variant="vertical"
            />
          ))}
        </div>

        <div className={styles.candidatesAction}>
          <Button href="/candidates" variant="secondary">
            {HOME_STRINGS.viewAllCandidates}
          </Button>
        </div>
      </section>

      <section className={`container ${styles.bannerSection}`}>
        <PollingBanner />
      </section>
    </>
  );
}
