export interface InvestorProfile {
  id: string;
  /** Display name of the investor */
  name: string;
  /** Verified designation/role label */
  designation: string;
  /** Optional verified organization or affiliation */
  organization?: string;
  /** Concise verified introduction */
  introduction: string;
  /** Optional extended biography once verified */
  biography?: string;
  /** Optional local or remote portrait image path (e.g. "/investors/anna.jpg") */
  portraitSrc?: string;
  /** Accessible alt text when a verified portrait is provided */
  portraitAlt?: string;
  /** Optional verified focus tags */
  focusAreas?: string[];
}

/**
 * Structured investor configuration.
 * Keep entries strictly limited to verified information; optional fields
 * (surname, organization, biography, portraitSrc) can be populated as they
 * become available without modifying UI components.
 */
export const INVESTORS_DATA: InvestorProfile[] = [
  {
    id: "anna",
    name: "Anna",
    designation: "Investor",
    introduction:
      "Supporting KavachX in building intelligent, privacy-first safety infrastructure powered by real-time AI threat detection.",
  },
];

export interface VisionPillar {
  id: string;
  title: string;
  description: string;
  eyebrow: string;
}

export const SHARED_VISION_PILLARS: VisionPillar[] = [
  {
    id: "innovation",
    eyebrow: "01 / Technology",
    title: "Innovation",
    description:
      "Advancing intelligent security through AI and real-time threat detection.",
  },
  {
    id: "trust",
    eyebrow: "02 / Foundation",
    title: "Trust",
    description:
      "Building dependable technology with privacy and security at its core.",
  },
  {
    id: "impact",
    eyebrow: "03 / Reach",
    title: "Impact",
    description:
      "Making intelligent safety infrastructure accessible across modern environments.",
  },
];

