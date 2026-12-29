import rawDataset from "./data/candidates.json";
import {
  BALLOT_STATUS_LABELS,
  FACT_KIND_LABELS,
  ORIGIN_LABELS,
  SITE_STRINGS,
} from "./strings";
import type {
  BallotStatus,
  Candidate,
  CandidateDataset,
  CandidateFilters,
  CandidateTab,
  Fact,
  FactKind,
  OriginState,
  Source,
} from "./types";

const MOCK_LATENCY_MS = 60;

let candidatesCache: Candidate[] | null = null;
let inFlightFetch: Promise<Candidate[]> | null = null;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function fetchCandidates(): Promise<Candidate[]> {
  if (candidatesCache) {
    return candidatesCache;
  }
  if (inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = (async () => {
    await delay(MOCK_LATENCY_MS);
    const dataset = rawDataset as CandidateDataset;
    const sorted = [...dataset.candidates].sort(
      (a, b) => a.ballotOrder - b.ballotOrder
    );
    candidatesCache = sorted;
    inFlightFetch = null;
    return candidatesCache;
  })();

  return inFlightFetch;
}

export async function getCandidateBySlug(
  slug: string
): Promise<Candidate | null> {
  const candidates = await fetchCandidates();
  const normalized = slug.trim().toLowerCase();
  return (
    candidates.find((item) => item.slug.toLowerCase() === normalized) ?? null
  );
}

export async function getFact(
  slug: string,
  factId: string
): Promise<{ candidate: Candidate; fact: Fact; sources: Source[] } | null> {
  const candidate = await getCandidateBySlug(slug);
  if (!candidate) {
    return null;
  }
  const fact = candidate.facts.find((item) => item.id === factId) ?? null;
  if (!fact) {
    return null;
  }
  const sources = candidate.sources.filter((source) =>
    fact.sourceIds.includes(source.id)
  );
  return { candidate, fact, sources };
}

export function getFactSources(candidate: Candidate, fact: Fact): Source[] {
  return candidate.sources.filter((source) =>
    fact.sourceIds.includes(source.id)
  );
}

export function getPairedFact(candidate: Candidate, fact: Fact): Fact | null {
  if (!fact.pairedFactId) {
    return null;
  }
  return candidate.facts.find((item) => item.id === fact.pairedFactId) ?? null;
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  let prev = new Array<number>(n + 1);
  let curr = new Array<number>(n + 1);

  for (let j = 0; j <= n; j += 1) {
    prev[j] = j;
  }

  for (let i = 1; i <= m; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    const swap = prev;
    prev = curr;
    curr = swap;
  }

  return prev[n];
}

function tokenMatchesFuzzy(token: string, fieldText: string): boolean {
  if (fieldText.includes(token)) {
    return true;
  }
  if (token.length < 3) {
    return false;
  }
  const maxDistance = token.length <= 4 ? 1 : 2;
  const words = fieldText.split(/\s+/).filter(Boolean);
  for (const word of words) {
    if (Math.abs(word.length - token.length) > maxDistance) {
      continue;
    }
    if (levenshteinDistance(token, word) <= maxDistance) {
      return true;
    }
  }
  return false;
}

export function searchCandidates(
  candidates: Candidate[],
  query: string
): Candidate[] {
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) {
    return candidates;
  }

  const tokens = cleaned.split(/\s+/).filter(Boolean);

  const scored = candidates
    .map((candidate) => {
      const searchableParts = [
        candidate.fullName,
        ...candidate.aliases,
        candidate.party,
        candidate.partyCode,
        candidate.runningMate,
      ].map((part) => part.toLowerCase());

      const combined = searchableParts.join(" ");

      let score = 0;
      if (candidate.fullName.toLowerCase().includes(cleaned)) {
        score += 10;
      }
      if (candidate.partyCode.toLowerCase() === cleaned) {
        score += 12;
      }
      if (combined.includes(cleaned)) {
        score += 6;
      }

      const allTokensMatch = tokens.every((token) =>
        searchableParts.some((part) => tokenMatchesFuzzy(token, part))
      );

      if (!allTokensMatch) {
        return null;
      }

      score += tokens.length * 2;
      return { candidate, score };
    })
    .filter(
      (entry): entry is { candidate: Candidate; score: number } =>
        entry !== null
    );

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.candidate.ballotOrder - b.candidate.ballotOrder;
  });

  return scored.map((entry) => entry.candidate);
}

export function filterCandidates(
  candidates: Candidate[],
  filters: CandidateFilters
): Candidate[] {
  return candidates.filter((candidate) => {
    const matchesParty =
      !filters.party ||
      filters.party === "all" ||
      candidate.partyCode === filters.party;
    const matchesStatus =
      !filters.ballotStatus ||
      filters.ballotStatus === "all" ||
      candidate.ballotStatus === filters.ballotStatus;
    return matchesParty && matchesStatus;
  });
}

export function getPartyOptions(
  candidates: Candidate[]
): Array<{ code: string; name: string }> {
  const seen = new Map<string, string>();
  for (const candidate of candidates) {
    if (!seen.has(candidate.partyCode)) {
      seen.set(candidate.partyCode, candidate.party);
    }
  }
  return Array.from(seen.entries()).map(([code, name]) => ({ code, name }));
}

export function getBallotStatusOptions(): Array<{
  value: BallotStatus;
  label: string;
}> {
  return (Object.keys(BALLOT_STATUS_LABELS) as BallotStatus[]).map((value) => ({
    value,
    label: BALLOT_STATUS_LABELS[value],
  }));
}

export function getPopularSearches(
  candidates: Candidate[],
  count: number,
  deterministic?: boolean
): string[] {
  const pool: string[] = [];
  for (const candidate of candidates) {
    pool.push(candidate.fullName);
    pool.push(candidate.partyCode);
  }
  const unique = Array.from(new Set(pool));
  if (unique.length <= count) {
    return unique;
  }

  if (deterministic) {
    return unique.slice(0, count);
  }

  const copy = [...unique];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy.slice(0, count);
}

export function getRandomCandidates(
  candidates: Candidate[],
  count: number
): Candidate[] {
  const copy = [...candidates];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy.slice(0, count);
}

export function getFactsForTab(
  candidate: Candidate,
  tab: CandidateTab
): Fact[] {
  if (tab === "overview") {
    return candidate.facts;
  }
  const kindMap: Record<Exclude<CandidateTab, "overview">, FactKind> = {
    education: "education",
    positions: "position",
    "party-membership": "party-membership",
    declaration: "declaration",
    "court-record": "court-record",
    "campaign-claim": "campaign-claim",
  };
  const targetKind = kindMap[tab];
  return candidate.facts.filter((fact) => fact.kind === targetKind);
}

export function getDisplayValue(value: string | undefined | null): string {
  if (!value || !value.trim()) {
    return SITE_STRINGS.noRecordFound;
  }
  return value;
}

export function getOriginLabel(state: OriginState): string {
  return ORIGIN_LABELS[state];
}

export function getBallotStatusLabel(status: BallotStatus): string {
  return BALLOT_STATUS_LABELS[status];
}

export function getFactKindLabel(kind: FactKind): string {
  return FACT_KIND_LABELS[kind];
}

export function formatRecordDate(isoDate?: string): string {
  if (!isoDate) {
    return "Not specified";
  }
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function buildCitation(
  candidate: Candidate,
  fact: Fact,
  accessedDate: string
): string {
  const sources = getFactSources(candidate, fact);
  const sourceTitle =
    sources.length > 0 ? sources[0].title : "Unlisted sample source";
  const publisher =
    sources.length > 0 ? sources[0].publisher : SITE_STRINGS.brandName;
  const formattedAccessed = formatRecordDate(accessedDate);
  const formattedPublished = formatRecordDate(fact.publishedAt);
  const valueText = getDisplayValue(fact.value);

  return `${SITE_STRINGS.brandName}. "${candidate.fullName}: ${fact.label} (${valueText})." Origin: ${getOriginLabel(fact.originState)}. Source: ${sourceTitle}, ${publisher} (${formattedPublished}). Accessed ${formattedAccessed}. /candidates/${candidate.slug}/facts/${fact.id}`;
}

export function buildFactPermalink(slug: string, factId: string): string {
  const path = `/candidates/${slug}/facts/${factId}`;
  if (typeof window === "undefined") {
    return path;
  }
  return `${window.location.origin}${path}`;
}

export function buildWhatsAppShareUrl(text: string, url: string): string {
  const message = `${text} ${url}`.trim();
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function getActiveFilterCount(filters: CandidateFilters): number {
  let count = 0;
  if (filters.party && filters.party !== "all") {
    count += 1;
  }
  if (filters.ballotStatus && filters.ballotStatus !== "all") {
    count += 1;
  }
  return count;
}
