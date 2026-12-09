export const LEGAL_DATES = {
  /** Update these configurable dates when legal review is finalized */
  effectiveDate: "[REQUIRES LEGAL CONFIRMATION – Effective Date]",
  lastUpdatedDate: "December 9, 2026",
} as const;

export const LEGAL_COMPANY_INFO = {
  brandName: "KavachX",
  /** Matches footer entity text; confirm exact legal registration details */
  entityName: "KAVACHX PVT. LTD.",
  websiteUrl: "https://kavachx.io",
  contactEmail: "connect@kavachx.io",
  registeredAddress: "[REQUIRES LEGAL CONFIRMATION – Registered Office Address]",
  registrationNumber:
    "[REQUIRES LEGAL CONFIRMATION – Corporate Registration / CIN]",
  governingLaw: "[REQUIRES LEGAL CONFIRMATION – Governing Law]",
  jurisdiction: "[REQUIRES LEGAL CONFIRMATION – Exclusive Court Jurisdiction]",
  dataProtectionOfficer:
    "[REQUIRES LEGAL CONFIRMATION – Grievance / Privacy Officer Details]",
  minimumAge: "[REQUIRES LEGAL CONFIRMATION – Minimum Age & Parental Consent Policy]",
  retentionPeriods:
    "[REQUIRES LEGAL CONFIRMATION – Specific Retention Timelines by Data Category]",
  hostingProvider:
    "[REQUIRES LEGAL CONFIRMATION – Cloud Hosting & Infrastructure Provider(s)]",
} as const;

export interface LegalTocItem {
  id: string;
  title: string;
}

