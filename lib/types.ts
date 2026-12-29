export type OriginState =
  | "official-record"
  | "self-declared"
  | "campaign-claim"
  | "disputed"
  | "retracted";

export type FactKind =
  | "identity"
  | "education"
  | "position"
  | "party-membership"
  | "declaration"
  | "court-record"
  | "campaign-claim";

export type BallotStatus =
  | "cleared"
  | "substituted"
  | "withdrawn"
  | "disqualified";

export type CandidateTab =
  | "overview"
  | "education"
  | "positions"
  | "party-membership"
  | "declaration"
  | "court-record"
  | "campaign-claim";

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url?: string;
  capturedAt: string;
  fileLabel?: string;
  fileSize?: string;
}

export interface Fact {
  id: string;
  kind: FactKind;
  label: string;
  value: string;
  originState: OriginState;
  validFrom?: string;
  validTo?: string;
  publishedAt: string;
  sourceIds: string[];
  retractionReason?: string;
  retractedAt?: string;
  replyText?: string;
  discrepancyNote?: string;
  pairedFactId?: string;
}

export interface Candidate {
  id: string;
  slug: string;
  fullName: string;
  aliases: string[];
  party: string;
  partyCode: string;
  runningMate: string;
  ballotStatus: BallotStatus;
  photoUrl?: string;
  lastReviewed: string;
  ballotOrder: number;
  facts: Fact[];
  sources: Source[];
}

export interface CandidateDataset {
  _comment: string;
  candidates: Candidate[];
}

export interface CandidateFilters {
  party: string;
  ballotStatus: string;
}

export interface CorrectionValues {
  email: string;
  target: string;
  details: string;
  evidenceUrl: string;
  evidenceFile: File | null;
  humanCheck: boolean;
}

export interface CorrectionErrors {
  email?: string;
  target?: string;
  details?: string;
  evidence?: string;
  evidenceUrl?: string;
  evidenceFile?: string;
  humanCheck?: string;
}

export type CorrectionStatus = "received" | "in-review" | "accepted" | "rejected";

export interface CorrectionSubmissionResult {
  ticketId: string;
  status: CorrectionStatus;
  submittedAt: string;
}

export interface CorrectionStatusRecord {
  ticketId: string;
  status: CorrectionStatus;
  submittedAt: string;
  updatedAt: string;
  targetLabel: string;
  note: string;
}

export interface PageMetadata {
  title: string;
  description: string;
}
