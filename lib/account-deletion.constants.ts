export const ACCOUNT_TYPES = ["User", "Other"] as const;
export type AccountType = (typeof ACCOUNT_TYPES)[number];

export const ACCOUNT_DELETION_REASONS = [
  "I no longer need this account.",
  "I am switching to another platform.",
  "I am concerned about privacy or data security.",
  "I am experiencing technical issues.",
  "I am not satisfied with the service.",
  "I created this account by mistake.",
  "Other.",
] as const;
export type AccountDeletionReason = (typeof ACCOUNT_DELETION_REASONS)[number];

export const ACCOUNT_DELETION_STATUSES = [
  "NEW",
  "UNDER_REVIEW",
  "APPROVED",
  "REJECTED",
  "COMPLETED",
] as const;
export type AccountDeletionStatus = (typeof ACCOUNT_DELETION_STATUSES)[number];

export const VERIFICATION_STATUSES = [
  "PENDING",
  "VERIFIED",
  "FAILED",
] as const;
export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_NAME_LENGTH = 120;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_FEEDBACK_LENGTH = 1000;

export interface AccountDeletionFormInput {
  name: string;
  email: string;
  accountType: AccountType;
  reason: AccountDeletionReason | "";
  additionalFeedback?: string;
  confirmed: boolean;
  /** Anti-bot honeypot field; must remain empty */
  website?: string;
}

export interface AccountDeletionActionResult {
  success: boolean;
  message: string;
  referenceId?: string;
  verificationRequired?: boolean;
  errorCode?:
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "DUPLICATE_ACTIVE_REQUEST"
    | "DB_ERROR"
    | "SERVER_ERROR";
}

export function isValidAccountType(value: unknown): value is AccountType {
  return (
    typeof value === "string" &&
    (ACCOUNT_TYPES as readonly string[]).includes(value)
  );
}

export function isValidDeletionReason(
  value: unknown
): value is AccountDeletionReason {
  return (
    typeof value === "string" &&
    (ACCOUNT_DELETION_REASONS as readonly string[]).includes(value)
  );
}

