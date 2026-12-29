import type { BallotStatus, CandidateTab, CorrectionStatus, FactKind, OriginState } from "./types";

export const SITE_STRINGS = {
  brandName: "ElectTruth NG",
  tagline: "Verified facts. Sourced records.",
  titleTemplate: "%s | ElectTruth NG",
  skipToContent: "Skip to main content",
  languageCode: "EN",
  languageLabel: "Language: English",
  sampleDataBadge: "Sample data",
  sampleDataNoticeTitle: "Sample data notice",
  sampleDataNoticeBody:
    "All candidate profiles, dates, and source references shown here are sample records for preview purposes. They are not real findings about any public official or candidate.",
  noRecordFound: "No record found",
  lastReviewedPrefix: "Last reviewed:",
  presidentialCandidateRole: "Presidential Candidate",
  ballotStatusPrefix: "Ballot status:",
  asOfPrefix: "As of",
  externalLinkHint: "(opens in a new tab)",
} as const;

export const NAV_STRINGS = {
  home: "Home",
  candidates: "Candidates",
  pollingUnit: "Polling Unit Guide",
  pollingUnitShort: "Polling Unit",
  about: "About",
  menu: "Menu",
  search: "Search candidates",
  corrections: "Submit a correction",
  funding: "Funding",
  privacy: "Privacy",
} as const;

export const FOOTER_STRINGS = {
  values: "Neutral / Transparent / Nigerian / Accessible",
  copyright: "2026 ElectTruth NG. Built for public civic verification.",
  description:
    "An independent civic record showing where each claim comes from, with no rankings, endorsements, or predictions.",
  linksHeading: "Explore",
  policiesHeading: "Standards",
  officialToolsHeading: "INEC Official Tools",
} as const;

export const ORIGIN_LABELS: Record<OriginState, string> = {
  "official-record": "Official record",
  "self-declared": "Self-declared",
  "campaign-claim": "Campaign claim",
  disputed: "Disputed",
  retracted: "Retracted",
};

export const ORIGIN_DESCRIPTIONS: Record<OriginState, string> = {
  "official-record":
    "Taken directly from a public government filing, court document, gazette, or INEC submission.",
  "self-declared":
    "Stated directly by the candidate on a signed form, sworn affidavit, or official biography.",
  "campaign-claim":
    "Published by the candidate or campaign team in a manifesto, speech, interview, or press note.",
  disputed:
    "Two or more sources disagree on this point. Both records and any campaign reply are shown side by side.",
  retracted:
    "Previously published on this record and later withdrawn after review. The page stays online with the reason for withdrawal.",
};

export const BALLOT_STATUS_LABELS: Record<BallotStatus, string> = {
  cleared: "Cleared",
  substituted: "Substituted",
  withdrawn: "Withdrawn",
  disqualified: "Disqualified",
};

export const FACT_KIND_LABELS: Record<FactKind, string> = {
  identity: "Identity",
  education: "Education",
  position: "Positions",
  "party-membership": "Party History",
  declaration: "Declarations",
  "court-record": "Court Records",
  "campaign-claim": "Campaign Claims",
};

export const CANDIDATE_TABS: Array<{ id: CandidateTab; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "education", label: "Education" },
  { id: "positions", label: "Positions" },
  { id: "party-membership", label: "Party History" },
  { id: "declaration", label: "Declarations" },
  { id: "court-record", label: "Court Records" },
  { id: "campaign-claim", label: "Campaign Claims" },
];

export const HOME_STRINGS = {
  heroTitleLine1: "Know the record.",
  heroTitleLine2: "Check the source.",
  heroSubtitle:
    "Read sourced, citable records for the 2027 Nigerian presidential candidates. Every item shows its origin, date, and source document so you can decide for yourself.",
  searchPlaceholder: "Search candidate name, alias, party, or running mate",
  searchButton: "Search",
  popularSearchesLabel: "Popular searches:",
  trustHeading: "How ElectTruth NG works",
  trustCards: [
    {
      id: "source-backed",
      title: "Source-backed",
      body: "Every fact links to its origin document, publisher, and date captured. No unsourced claims.",
    },
    {
      id: "transparent",
      title: "Transparent",
      body: "We label whether a fact is an official record, self-declared, a campaign claim, disputed, or retracted.",
    },
    {
      id: "neutral",
      title: "Neutral",
      body: "Candidates appear in INEC ballot order. No scores, no rankings, no endorsements, and no predictions.",
    },
    {
      id: "right-to-check",
      title: "Your right to check",
      body: "Spot a mistake? Send evidence without creating an account. Editors review every submission.",
    },
  ],
  candidatesHeading: "2027 Presidential Candidates",
  candidatesIntro:
    "Browse candidate records listed in INEC ballot order. Select any candidate to inspect their sourced facts.",
  viewAllCandidates: "View all candidates",
  pollingBannerTitle: "Find where you vote",
  pollingBannerBody:
    "Confirm your voter registration and locate your polling unit directly using INEC's official tools.",
  pollingBannerAction: "Open polling unit guide",
} as const;

export const CANDIDATES_PAGE_STRINGS = {
  title: "2027 Presidential Candidates",
  subtitle:
    "Listed in INEC ballot order. Search by candidate name, nickname, party, or running mate.",
  searchLabel: "Search candidates",
  searchPlaceholder: "Try a name, party code, or running mate",
  searchButton: "Search",
  clearSearch: "Clear search",
  filterButton: "Filter",
  filterHeading: "Filter candidates",
  partyFilterLabel: "Party",
  allParties: "All parties",
  statusFilterLabel: "Ballot status",
  allStatuses: "All statuses",
  resetFilters: "Reset filters",
  applyFilters: "Close filters",
  foundSingular: "1 candidate found",
  foundPlural: "{count} candidates found",
  emptyTitle: "No candidate found",
  emptyBody:
    "Try checking the spelling, clearing your filters, or report a missing candidate record with evidence.",
  emptyAction: "Submit a correction",
  loadingText: "Loading candidate records...",
} as const;

export const PROFILE_STRINGS = {
  backToCandidates: "Back to all candidates",
  checkRecordButton: "Check this record",
  runningMateLabel: "Running mate",
  partyLabel: "Political party",
  ballotOrderLabel: "Ballot order",
  aliasesLabel: "Also known as",
  keyFactsHeading: "Key Facts",
  noFactsInTab: "No record found in this section.",
  discrepancyHeading: "Records differ",
  campaignReplyHeading: "Campaign reply",
  viewFactDetails: "View source",
  retractedLabel: "Retracted on",
  samplePhotoAlt: "Placeholder silhouette for",
} as const;

export const FACT_PAGE_STRINGS = {
  backToCandidate: "Back to candidate",
  detailsHeading: "Fact details",
  sourceLabel: "Source",
  publisherLabel: "Publisher",
  publishedLabel: "Published",
  validFromLabel: "Valid from",
  validToLabel: "Valid to",
  notSpecified: "Not specified",
  permalinkLabel: "Permalink",
  shareHeading: "Share this fact",
  shareWhatsApp: "Share on WhatsApp",
  copyLink: "Copy link",
  linkCopied: "Link copied",
  sourceDocHeading: "Source document",
  downloadButton: "Download document",
  downloadNotice: "Sample record file download is disabled in this preview.",
  citeHeading: "Cite this fact",
  copyCitation: "Copy citation",
  citationCopied: "Citation copied",
  reportIssue: "Report an issue with this fact",
  retractedHeading: "This fact has been retracted",
  retractionReasonLabel: "Reason for retraction",
  retractionDateLabel: "Retraction date",
  discrepancyHeading: "Records differ",
  campaignReplyHeading: "Campaign reply",
  printButton: "Print record",
  notFoundTitle: "Fact record not found",
  notFoundBody: "We could not find this fact on the selected candidate profile.",
} as const;

export const POLLING_UNIT_STRINGS = {
  title: "Find your polling unit",
  subtitle:
    "Step-by-step instructions to verify your voter registration and locate your polling unit using INEC's official portals.",
  noticeTitle: "Important notice",
  noticeBody:
    "ElectTruth NG does not keep a polling unit database and never asks for your NIN, VIN, or personal ID. Always check your details directly on INEC's official tools.",
  stepsHeading: "Three steps before election day",
  step1Title: "Check your voter registration",
  step1Body:
    "Open the INEC registration verification tool to confirm your voter record is active.",
  step1Action: "Check registration on INEC",
  step2Title: "Find your polling unit",
  step2Body:
    "Use the INEC Polling Unit Locator to find the exact location, ward, and code of where you will vote.",
  step2Action: "Locate polling unit on INEC",
  step3Title: "Prepare for election day",
  step3Body:
    "Keep your PVC ready, check the election timetable below, and plan your route early.",
  step3Action: "Jump to voter checklist",
  toolsHeading: "Official INEC tools",
  tool1Title: "INEC Registration Check",
  tool1Body: "Verify your voter registration status on the official INEC portal.",
  tool2Title: "INEC Polling Unit Locator",
  tool2Body: "Browse Nigerian states, LGAs, and wards to find your polling unit.",
  openTool: "Open tool",
  datesHeading: "Key dates for 2027 presidential election",
  checklistHeading: "Voter checklist",
  offlineNote:
    "Tip: Visit this page once while online. On supported Android browsers, it stays available to read offline.",
} as const;

export const CORRECTION_STRINGS = {
  title: "Submit a correction",
  subtitle:
    "Help us keep the record accurate. Provide evidence and we'll review it. You do not need an account.",
  privacyNote:
    "We do not collect NIN or government ID numbers. Any email you enter is used only to follow up on your ticket and is never displayed publicly.",
  emailLabel: "Email (optional)",
  emailPlaceholder: "name@example.com",
  emailHelp: "Leave blank if you prefer to stay anonymous.",
  targetLabel: "What are you correcting?",
  targetPlaceholder: "Select a record or topic",
  targetRequiredHint: "Required",
  detailsLabel: "Correction details",
  detailsPlaceholder:
    "Describe what should be updated or corrected and explain what the evidence shows.",
  evidenceHeading: "Evidence (provide a link, a file, or both)",
  evidenceUrlLabel: "Evidence link",
  evidenceUrlPlaceholder: "https://example.org/official-document",
  evidenceFileLabel: "Upload evidence file",
  dropzonePrompt: "Drag and drop a file here, or choose a file",
  dropzoneHint: "PDF, PNG, or JPG only. Maximum file size 10MB.",
  dropzoneChoose: "Choose file",
  dropzoneRemove: "Remove file",
  humanCheckLabel: "I confirm I am a real person submitting accurate evidence for editorial review.",
  submitButton: "Submit correction",
  submittingButton: "Submitting...",
  requiredMark: "Required",
  sidebarHeading: "What happens next",
  sidebarItems: [
    "You receive a ticket ID immediately after submission.",
    "Nothing is published automatically.",
    "Our editors check your evidence against primary sources.",
    "If a published fact changes, we note the update date or issue a retraction with the reason.",
  ],
} as const;

export const CORRECTION_STATUS_LABELS: Record<CorrectionStatus, string> = {
  received: "Received",
  "in-review": "In review",
  accepted: "Accepted",
  rejected: "Rejected",
};

export const CORRECTION_RECEIVED_STRINGS = {
  title: "Correction received",
  ticketLabel: "Ticket ID:",
  reviewNotice: "Nothing is published automatically. Our editors review every submission.",
  viewStatusButton: "View status",
  checkingStatus: "Checking status...",
  statusHeading: "Review status",
  submittedLabel: "Submitted",
  updatedLabel: "Last updated",
  targetLabel: "Record",
  noteLabel: "Status note",
  allStatusesHeading: "Possible review stages",
  submitAnother: "Submit another correction",
  backHome: "Back to home",
} as const;

export const ABOUT_STRINGS = {
  title: "About ElectTruth NG",
  subtitle:
    "An independent, lightweight civic reference giving Nigerians sourced records for the 2027 presidential election.",
  sections: [
    {
      id: "why-we-built-this",
      heading: "Why we built this",
      body: "During elections, screenshots, rumours, and edited clips move faster than official documents. ElectTruth NG gives first-time and returning voters a single calm, fast-loading place to check what is on the public record and see the original source directly.",
    },
    {
      id: "what-you-will-find",
      heading: "What you will find",
      body: "One dedicated page for each cleared presidential candidate in INEC ballot order, linking every fact to its origin, publisher, date, and review timestamp. You will also find plain-language guides to INEC's official voter tools and an open correction form.",
    },
    {
      id: "how-we-stay-fair",
      heading: "How we stay fair",
      body: "Every candidate follows the exact same profile template, fact categories, and review standard. We do not use scores, rankings, colour-coded grades, or emotional adjectives. When two sources disagree, we display both records neutrally alongside any official campaign reply.",
    },
    {
      id: "what-we-do-not-do",
      heading: "What we do not do",
      body: "We do not declare claims true or false. We do not endorse candidates or political parties. We do not run polls or make predictions. We do not maintain a voter register or polling unit database, and we never ask for your NIN, PVC number, or account login.",
    },
    {
      id: "submit-correction",
      heading: "How to submit a correction",
      body: "Anyone can flag an error, missing document, or outdated record through the correction page. Attach a link or document as evidence. Every submission gets a ticket ID and is reviewed by editors before anything changes.",
    },
  ],
  originLegendHeading: "How to read a fact",
  originLegendIntro:
    "Every fact carries one of five origin labels so you can immediately tell where the information comes from.",
  mastheadHeading: "Who runs this",
  mastheadIntro:
    "ElectTruth NG is managed by an independent editorial team. Replace bracketed placeholders before public launch.",
  mastheadRows: [
    { role: "Host organisation", value: "[Host organisation name]" },
    { role: "Editor-in-chief", value: "[Editor-in-chief full name]" },
    { role: "Research lead", value: "[Research lead full name]" },
    { role: "Fact-check editors", value: "[Editorial team names]" },
    { role: "Technical lead", value: "[Technical lead full name]" },
  ],
  fundingHeading: "Who pays",
  fundingBody:
    "Funding details will be published publicly before launch. Current placeholder: [Primary donor or host grant details]. We accept no funding from political parties, candidates, or campaign organisations.",
  dataHeading: "Your data",
  dataBody:
    "ElectTruth NG requires no user account, uses no third-party advertising trackers, and collects no NIN or voter ID details. See our Privacy page for full policy details.",
  contactsHeading: "Contacts",
  contactsBody:
    "Editorial desk: [editorial@example.org] | Corrections: [corrections@example.org] | Press and partnerships: [info@example.org] | Office: [City, Nigeria address placeholder].",
} as const;

export const PLACEHOLDER_PAGES = {
  funding: {
    title: "Funding",
    subtitle: "How ElectTruth NG is supported and kept independent.",
    body: "[Add full funding disclosure here: grant amounts, donor names, fiscal year, and conflict-of-interest policy. ElectTruth NG does not accept funding from political parties, candidates, or campaign committees.]",
  },
  privacy: {
    title: "Privacy",
    subtitle: "How we handle visitor information and correction submissions.",
    body: "[Add full privacy policy here: data controller name, retention period for optional correction emails, hosting region, and contact email for removal requests. ElectTruth NG requires no user account and never collects NIN or government ID numbers.]",
  },
} as const;

export const MENU_STRINGS = {
  title: "Menu",
  subtitle: "Information, standards, and ways to reach the editorial team.",
} as const;

export const ERROR_STRINGS = {
  notFoundTitle: "Page not found",
  notFoundBody:
    "The page you are looking for may have moved or does not exist. Use the links below to continue reading candidate records.",
  notFoundHome: "Go to home",
  notFoundCandidates: "Browse candidates",
  errorTitle: "Something went wrong",
  errorBody:
    "We had trouble loading this page. Please try again. If the problem continues, return to the home page.",
  errorRetry: "Try again",
  errorHome: "Go to home",
} as const;
