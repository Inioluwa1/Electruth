"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { CandidateCard } from "@/components/CandidateCard";
import { EmptyState } from "@/components/EmptyState";
import { FilterIcon } from "@/components/Icons";
import { PopularSearches } from "@/components/PopularSearches";
import { SearchBar } from "@/components/SearchBar";
import {
  fetchCandidates,
  filterCandidates,
  getActiveFilterCount,
  getBallotStatusOptions,
  getPartyOptions,
  getPopularSearches,
  searchCandidates,
} from "@/lib/candidates";
import { useRouter, useSearchParams } from "@/lib/navigation";
import { CANDIDATES_PAGE_STRINGS } from "@/lib/strings";
import type { Candidate, CandidateFilters } from "@/lib/types";
import styles from "./page.module.css";

export const metadata = {
  title: "Candidates",
  description:
    "Browse and search the 2027 Nigerian presidential candidates in INEC ballot order.",
};

export default function CandidatesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [popularTerms, setPopularTerms] = useState<string[]>([]);
  const [query, setQuery] = useState(initialQuery);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<CandidateFilters>({
    party: "all",
    ballotStatus: "all",
  });

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    let active = true;
    fetchCandidates().then((list) => {
      if (!active) return;
      setCandidates(list);
      setPopularTerms(getPopularSearches(list, 4));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const partyOptions = useMemo(() => getPartyOptions(candidates), [candidates]);
  const statusOptions = useMemo(() => getBallotStatusOptions(), []);

  const results = useMemo(() => {
    const filtered = filterCandidates(candidates, filters);
    return searchCandidates(filtered, query);
  }, [candidates, filters, query]);

  const activeFilterCount = getActiveFilterCount(filters);

  const syncQueryToUrl = (nextQuery: string) => {
    const trimmed = nextQuery.trim();
    if (!trimmed) {
      router.replace("/candidates");
    } else {
      router.replace(`/candidates?q=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    syncQueryToUrl(value);
  };

  const handleSubmit = (value: string) => {
    setQuery(value);
    syncQueryToUrl(value);
  };

  const handleClearSearch = () => {
    setQuery("");
    router.replace("/candidates");
  };

  const handleResetFilters = () => {
    setFilters({ party: "all", ballotStatus: "all" });
  };

  const countLabel =
    results.length === 1
      ? CANDIDATES_PAGE_STRINGS.foundSingular
      : CANDIDATES_PAGE_STRINGS.foundPlural.replace(
          "{count}",
          String(results.length)
        );

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1 className={styles.title}>{CANDIDATES_PAGE_STRINGS.title}</h1>
        <p className={styles.subtitle}>{CANDIDATES_PAGE_STRINGS.subtitle}</p>
      </header>

      <div className={styles.searchBlock}>
        <SearchBar
          value={query}
          onChange={handleQueryChange}
          onSubmit={handleSubmit}
          label={CANDIDATES_PAGE_STRINGS.searchLabel}
          placeholder={CANDIDATES_PAGE_STRINGS.searchPlaceholder}
          buttonLabel={CANDIDATES_PAGE_STRINGS.searchButton}
        />
        <PopularSearches items={popularTerms} onSelect={handleSubmit} />
      </div>

      <div className={styles.toolbar}>
        <p className={styles.countText} aria-live="polite">
          {loading ? CANDIDATES_PAGE_STRINGS.loadingText : countLabel}
        </p>

        <div className={styles.toolbarActions}>
          {query.trim() ? (
            <button
              type="button"
              className={styles.clearLinkButton}
              onClick={handleClearSearch}
            >
              {CANDIDATES_PAGE_STRINGS.clearSearch}
            </button>
          ) : null}

          <button
            type="button"
            className={`${styles.filterButton} ${
              filterOpen || activeFilterCount > 0
                ? styles.filterButtonActive
                : ""
            }`}
            aria-expanded={filterOpen}
            aria-controls="candidate-filter-panel"
            onClick={() => setFilterOpen((prev) => !prev)}
          >
            <FilterIcon />
            <span>
              {CANDIDATES_PAGE_STRINGS.filterButton}
              {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </button>
        </div>
      </div>

      {filterOpen ? (
        <section
          id="candidate-filter-panel"
          className={styles.filterPanel}
          aria-label={CANDIDATES_PAGE_STRINGS.filterHeading}
        >
          <div className={styles.filterGrid}>
            <div className={styles.filterField}>
              <label htmlFor="party-filter" className={styles.filterLabel}>
                {CANDIDATES_PAGE_STRINGS.partyFilterLabel}
              </label>
              <select
                id="party-filter"
                className={styles.select}
                value={filters.party}
                onChange={(event) =>
                  setFilters((prev) => ({
                    ...prev,
                    party: event.target.value,
                  }))
                }
              >
                <option value="all">
                  {CANDIDATES_PAGE_STRINGS.allParties}
                </option>
                {partyOptions.map((option) => (
                  <option key={option.code} value={option.code}>
                    {option.code} ({option.name})
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filterField}>
              <label htmlFor="status-filter" className={styles.filterLabel}>
                {CANDIDATES_PAGE_STRINGS.statusFilterLabel}
              </label>
              <select
                id="status-filter"
                className={styles.select}
                value={filters.ballotStatus}
                onChange={(event) =>
                  setFilters((prev) => ({
                    ...prev,
                    ballotStatus: event.target.value,
                  }))
                }
              >
                <option value="all">
                  {CANDIDATES_PAGE_STRINGS.allStatuses}
                </option>
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.filterPanelFooter}>
            <Button variant="secondary" onClick={handleResetFilters}>
              {CANDIDATES_PAGE_STRINGS.resetFilters}
            </Button>
            <Button variant="primary" onClick={() => setFilterOpen(false)}>
              {CANDIDATES_PAGE_STRINGS.applyFilters}
            </Button>
          </div>
        </section>
      ) : null}

      {loading ? (
        <div className={styles.loading}>
          {CANDIDATES_PAGE_STRINGS.loadingText}
        </div>
      ) : results.length === 0 ? (
        <EmptyState
          title={CANDIDATES_PAGE_STRINGS.emptyTitle}
          body={CANDIDATES_PAGE_STRINGS.emptyBody}
          actionLabel={CANDIDATES_PAGE_STRINGS.emptyAction}
          actionHref="/corrections?target=missing-candidate"
        />
      ) : (
        <ul className={styles.list}>
          {results.map((candidate) => (
            <li key={candidate.id}>
              <CandidateCard candidate={candidate} variant="horizontal" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
