export const INEC_LINKS = {
  registrationCheck: "https://cvr.inecnigeria.org/vvs",
  pollingUnitLocator: "https://cvr.inecnigeria.org/pu",
  resultsPortal: "https://inecelectionresults.ng",
  mainSite: "https://inecnigeria.org",
} as const;

export interface VoterChecklistItem {
  id: string;
  title: string;
  detail: string;
  sourceLabel: string;
  sourceUrl: string;
  asOf: string;
}

export const KEY_DATES: VoterChecklistItem[] = [
  {
    id: "date-notice-of-poll",
    title: "Notice of poll published",
    detail: "29 December 2026. INEC publishes the official notice of the presidential poll.",
    sourceLabel: "INEC official timetable",
    sourceUrl: INEC_LINKS.mainSite,
    asOf: "2026-12-29",
  },
  {
    id: "date-campaigns-end",
    title: "Public campaigns end",
    detail: "14 January 2027. Campaigning ends 24 hours before voting begins.",
    sourceLabel: "INEC official timetable",
    sourceUrl: INEC_LINKS.mainSite,
    asOf: "2026-12-29",
  },
  {
    id: "date-election-day",
    title: "Presidential election day",
    detail: "16 January 2027. Accreditation and voting take place at assigned polling units.",
    sourceLabel: "INEC official timetable",
    sourceUrl: INEC_LINKS.mainSite,
    asOf: "2026-12-29",
  },
];

export const VOTER_CHECKLIST_ITEMS: VoterChecklistItem[] = [
  {
    id: "check-pvc",
    title: "Bring your Permanent Voter Card (PVC)",
    detail:
      "Your PVC is required for voter accreditation via the Bimodal Voter Accreditation System (BVAS) at your assigned polling unit.",
    sourceLabel: "INEC Voter Education",
    sourceUrl: INEC_LINKS.mainSite,
    asOf: "2026-12-15",
  },
  {
    id: "check-unit",
    title: "Confirm your exact polling unit before election day",
    detail:
      "Use the INEC Polling Unit Locator to verify your state, LGA, ward, and polling unit name and code before leaving home.",
    sourceLabel: "INEC Polling Unit Locator",
    sourceUrl: INEC_LINKS.pollingUnitLocator,
    asOf: "2026-12-15",
  },
  {
    id: "check-arrive-early",
    title: "Arrive early and dress for the weather",
    detail:
      "Bring drinking water and comfortable shoes. Queues are organised at the polling unit before accreditation starts.",
    sourceLabel: "INEC Voter Guide",
    sourceUrl: INEC_LINKS.mainSite,
    asOf: "2026-12-15",
  },
  {
    id: "check-no-campaign",
    title: "Do not wear party symbols or campaign inside the voting area",
    detail:
      "Keep polling units calm and neutral. Follow directions from INEC polling officers on duty.",
    sourceLabel: "Electoral Act guidance (INEC)",
    sourceUrl: INEC_LINKS.mainSite,
    asOf: "2026-12-15",
  },
  {
    id: "check-results",
    title: "Follow official results directly",
    detail:
      "Presiding officers upload polling unit result sheets directly to the INEC Result Viewing Portal after counting.",
    sourceLabel: "INEC IReV Portal",
    sourceUrl: INEC_LINKS.resultsPortal,
    asOf: "2026-12-15",
  },
];
