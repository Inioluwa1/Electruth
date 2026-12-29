import type {
  Candidate,
  CorrectionErrors,
  CorrectionStatus,
  CorrectionStatusRecord,
  CorrectionSubmissionResult,
  CorrectionValues,
} from "./types";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ["application/pdf", "image/png", "image/jpeg"];
const ALLOWED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg"];
const STORAGE_KEY = "electtruth_correction_tickets";

const memoryTickets = new Map<string, CorrectionStatusRecord>();

export interface CorrectionTargetOption {
  value: string;
  label: string;
}

export function getCorrectionTargets(
  candidates: Candidate[]
): CorrectionTargetOption[] {
  const options: CorrectionTargetOption[] = [
    { value: "general-site", label: "General website error or typo" },
    { value: "missing-candidate", label: "Missing candidate record" },
    { value: "polling-unit-guide", label: "Polling unit guide or key dates" },
  ];

  for (const candidate of candidates) {
    options.push({
      value: `candidate:${candidate.slug}`,
      label: `${candidate.fullName} (${candidate.partyCode}) profile`,
    });
    for (const fact of candidate.facts) {
      options.push({
        value: `fact:${candidate.slug}:${fact.id}`,
        label: `${candidate.fullName}: ${fact.label} (${fact.id})`,
      });
    }
  }

  return options;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateEvidenceFile(file: File | null): string | undefined {
  if (!file) {
    return undefined;
  }
  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = ALLOWED_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const hasAllowedMime = ALLOWED_MIME_TYPES.includes(file.type);

  if (!hasAllowedExtension && !hasAllowedMime) {
    return "Only PDF, PNG, or JPG files are accepted.";
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return "File size must be 10MB or smaller.";
  }

  return undefined;
}

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateCorrection(values: CorrectionValues): CorrectionErrors {
  const errors: CorrectionErrors = {};

  const trimmedEmail = values.email.trim();
  if (trimmedEmail) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      errors.email = "Enter a valid email address or leave this blank.";
    }
  }

  if (!values.target.trim()) {
    errors.target = "Select the record or topic you are correcting.";
  }

  const trimmedDetails = values.details.trim();
  if (!trimmedDetails) {
    errors.details = "Describe the correction needed.";
  } else if (trimmedDetails.length < 20) {
    errors.details = "Please include at least 20 characters explaining the issue.";
  }

  const trimmedUrl = values.evidenceUrl.trim();
  if (trimmedUrl && !isValidHttpUrl(trimmedUrl)) {
    errors.evidenceUrl = "Evidence link must start with https:// or http://.";
  }

  const fileError = validateEvidenceFile(values.evidenceFile);
  if (fileError) {
    errors.evidenceFile = fileError;
  }

  if (!trimmedUrl && !values.evidenceFile) {
    errors.evidence = "Provide an evidence link, an evidence file, or both.";
  }

  if (!values.humanCheck) {
    errors.humanCheck = "Please tick this box to confirm you are a real person.";
  }

  return errors;
}

export function hasCorrectionErrors(errors: CorrectionErrors): boolean {
  return Object.keys(errors).length > 0;
}

function generateTicketId(): string {
  const randomDigits = Math.floor(100 + Math.random() * 900);
  const year = 2026;
  return `ET-${year}-00${randomDigits}`;
}

function saveTicketWithoutPersonalData(record: CorrectionStatusRecord): void {
  memoryTickets.set(record.ticketId, record);
  if (typeof window === "undefined") {
    return;
  }
  try {
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: Record<string, CorrectionStatusRecord> = existingRaw
      ? (JSON.parse(existingRaw) as Record<string, CorrectionStatusRecord>)
      : {};
    parsed[record.ticketId] = record;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage errors on restricted browsers
  }
}

function readTicket(ticketId: string): CorrectionStatusRecord | null {
  const normalized = ticketId.trim().toUpperCase();
  const fromMemory = memoryTickets.get(normalized);
  if (fromMemory) {
    return fromMemory;
  }
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    if (!existingRaw) {
      return null;
    }
    const parsed = JSON.parse(existingRaw) as Record<
      string,
      CorrectionStatusRecord
    >;
    return parsed[normalized] ?? null;
  } catch {
    return null;
  }
}

export async function submitCorrection(
  values: CorrectionValues
): Promise<CorrectionSubmissionResult> {
  await new Promise((resolve) => {
    setTimeout(resolve, 450);
  });

  const ticketId = generateTicketId();
  const submittedAt = new Date().toISOString().slice(0, 10);

  // Never store, log, or echo back the optional email address
  const record: CorrectionStatusRecord = {
    ticketId,
    status: "received",
    submittedAt,
    updatedAt: submittedAt,
    targetLabel: values.target,
    note: "Your submission is in the editorial queue awaiting initial review.",
  };

  saveTicketWithoutPersonalData(record);

  return {
    ticketId,
    status: "received",
    submittedAt,
  };
}

export async function getCorrectionStatus(
  ticketId: string
): Promise<CorrectionStatusRecord> {
  await new Promise((resolve) => {
    setTimeout(resolve, 250);
  });

  const normalized = ticketId.trim().toUpperCase();
  const saved = readTicket(normalized);
  if (saved) {
    return saved;
  }

  const today = new Date().toISOString().slice(0, 10);
  const statusBySuffix: Record<string, { status: CorrectionStatus; note: string }> = {
    "1": {
      status: "in-review",
      note: "An editor is checking the submitted evidence against the primary record.",
    },
    "2": {
      status: "accepted",
      note: "The evidence matched primary documentation and the record has been updated.",
    },
    "3": {
      status: "rejected",
      note: "The submitted evidence was insufficient to change the sourced record.",
    },
  };

  const suffix = normalized.slice(-1);
  const matched = statusBySuffix[suffix] ?? {
    status: "received" as CorrectionStatus,
    note: "Received in the editorial queue. Nothing is published automatically.",
  };

  return {
    ticketId: normalized || "ET-2026-00123",
    status: matched.status,
    submittedAt: today,
    updatedAt: today,
    targetLabel: "Submitted record",
    note: matched.note,
  };
}

export function getAllCorrectionStatuses(): CorrectionStatus[] {
  return ["received", "in-review", "accepted", "rejected"];
}

export function buildCorrectionLinkForFact(
  slug: string,
  factId: string
): string {
  return `/corrections?target=${encodeURIComponent(`fact:${slug}:${factId}`)}&fact=${encodeURIComponent(factId)}`;
}

export function parseInitialCorrectionTarget(
  searchParams: URLSearchParams,
  candidates: Candidate[]
): string {
  const directTarget = searchParams.get("target");
  if (directTarget) {
    return directTarget;
  }
  const factParam = searchParams.get("fact");
  if (factParam) {
    for (const candidate of candidates) {
      const found = candidate.facts.find((item) => item.id === factParam);
      if (found) {
        return `fact:${candidate.slug}:${found.id}`;
      }
    }
  }
  const candidateParam = searchParams.get("candidate");
  if (candidateParam) {
    const found = candidates.find((item) => item.slug === candidateParam);
    if (found) {
      return `candidate:${found.slug}`;
    }
  }
  return "";
}
