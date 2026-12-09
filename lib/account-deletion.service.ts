import {
  EMAIL_REGEX,
  MAX_EMAIL_LENGTH,
  MAX_FEEDBACK_LENGTH,
  MAX_NAME_LENGTH,
  isValidAccountType,
  isValidDeletionReason,
  type AccountDeletionActionResult,
  type AccountDeletionFormInput,
  type AccountDeletionStatus,
  type AccountType,
  type AccountDeletionReason,
  type VerificationStatus,
} from "@/lib/account-deletion.constants";
import { checkRateLimit, type RateLimitResult } from "@/lib/rate-limit";

export const GENERIC_DELETION_FAILURE =
  "Unable to process your request. Please try again.";

export interface ValidatedDeletionPayload {
  name: string;
  email: string;
  accountType: AccountType;
  reason: AccountDeletionReason;
  additionalFeedback: string;
}

export function validateDeletionPayload(
  input: Partial<AccountDeletionFormInput> | null | undefined
):
  | { valid: true; data: ValidatedDeletionPayload }
  | { valid: false; message: string } {
  if (!input || typeof input !== "object") {
    return { valid: false, message: "Invalid request payload." };
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email =
    typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const additionalFeedback =
    typeof input.additionalFeedback === "string"
      ? input.additionalFeedback.trim()
      : "";

  if (!name) {
    return { valid: false, message: "Please enter your full name." };
  }
  if (name.length > MAX_NAME_LENGTH) {
    return {
      valid: false,
      message: `Full name must be ${MAX_NAME_LENGTH} characters or fewer.`,
    };
  }

  if (!email) {
    return {
      valid: false,
      message: "Please enter your registered email address.",
    };
  }
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return { valid: false, message: "Please enter a valid email address." };
  }

  if (!isValidAccountType(input.accountType)) {
    return { valid: false, message: "Please select a valid account type." };
  }

  if (!isValidDeletionReason(input.reason)) {
    return {
      valid: false,
      message: "Please select a valid reason for account deletion.",
    };
  }

  if (additionalFeedback.length > MAX_FEEDBACK_LENGTH) {
    return {
      valid: false,
      message: `Additional feedback must be ${MAX_FEEDBACK_LENGTH} characters or fewer.`,
    };
  }

  if (input.confirmed !== true) {
    return {
      valid: false,
      message:
        "Please confirm that you understand the account deletion review process.",
    };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      accountType: input.accountType,
      reason: input.reason,
      additionalFeedback,
    },
  };
}

export interface StoredDeletionRecord {
  referenceId: string;
  name: string;
  email: string;
  accountType: AccountType;
  reason: AccountDeletionReason;
  additionalFeedback: string;
  status: AccountDeletionStatus;
  verificationStatus: VerificationStatus;
  requestedAt: Date;
  verifiedAt: Date | null;
  processedAt: Date | null;
  adminNotes: string;
  userId: string | null;
  auditLog: Array<{
    action: string;
    fromStatus?: AccountDeletionStatus;
    toStatus?: AccountDeletionStatus;
    verificationStatus?: VerificationStatus;
    actorType: "SYSTEM" | "USER" | "ADMIN";
    actorId?: string;
    note?: string;
    timestamp: Date;
  }>;
}

export interface DeletionServiceDeps {
  clientIpHash: string;
  emailHash: string;
  rateLimiter?: (
    key: string,
    limit: number,
    windowMs: number
  ) => RateLimitResult;
  getAuthenticatedUser: () => Promise<{ id: string; email: string } | null>;
  connectDb: () => Promise<void>;
  findActiveRequestByEmail: (
    email: string
  ) => Promise<StoredDeletionRecord | null>;
  createRequestRecord: (
    record: StoredDeletionRecord
  ) => Promise<StoredDeletionRecord>;
  generateRefId: () => string;
  createVerifyToken: (referenceId: string, email: string) => string | null;
  sendNotifications: (params: {
    record: StoredDeletionRecord;
    verificationToken: string | null;
  }) => Promise<void>;
  logEvent: (level: "info" | "warn" | "error", event: string, meta?: Record<string, unknown>) => void;
}

const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_LIMIT = 5;
const EMAIL_WINDOW_MS = 15 * 60 * 1000;
const EMAIL_LIMIT = 3;

export async function processAccountDeletionRequest(
  input: Partial<AccountDeletionFormInput>,
  deps: DeletionServiceDeps
): Promise<AccountDeletionActionResult> {
  // 1. Honeypot check (bot protection)
  if (typeof input?.website === "string" && input.website.trim().length > 0) {
    deps.logEvent("warn", "account_deletion_honeypot_triggered", {
      ipHash: deps.clientIpHash,
    });
    return {
      success: false,
      message: GENERIC_DELETION_FAILURE,
      errorCode: "VALIDATION_ERROR",
    };
  }

  // 2. Strict server-side validation
  const validation = validateDeletionPayload(input);
  if (!validation.valid) {
    return {
      success: false,
      message: validation.message,
      errorCode: "VALIDATION_ERROR",
    };
  }
  const clean = validation.data;

  // 3. Sliding-window rate limiting (IP + normalized email hash)
  const limiter = deps.rateLimiter ?? checkRateLimit;
  const ipLimitResult = limiter(
    `account-del:ip:${deps.clientIpHash}`,
    IP_LIMIT,
    IP_WINDOW_MS
  );
  if (!ipLimitResult.allowed) {
    deps.logEvent("warn", "account_deletion_rate_limited", {
      scope: "ip",
      retryAfterSeconds: ipLimitResult.retryAfterSeconds,
    });
    return {
      success: false,
      message: "Too many requests. Please wait a few minutes and try again.",
      errorCode: "RATE_LIMITED",
    };
  }

  const emailLimitResult = limiter(
    `account-del:email:${deps.emailHash}`,
    EMAIL_LIMIT,
    EMAIL_WINDOW_MS
  );
  if (!emailLimitResult.allowed) {
    deps.logEvent("warn", "account_deletion_rate_limited", {
      scope: "email",
      retryAfterSeconds: emailLimitResult.retryAfterSeconds,
    });
    return {
      success: false,
      message:
        "Too many requests for this email address. Please try again later.",
      errorCode: "RATE_LIMITED",
    };
  }

  // 4. Optional server-side session verification (never trust client-supplied userId)
  let sessionUser: { id: string; email: string } | null = null;
  try {
    sessionUser = await deps.getAuthenticatedUser();
  } catch {
    sessionUser = null;
  }

  const isSessionVerified = Boolean(
    sessionUser?.id &&
      sessionUser.email &&
      sessionUser.email.trim().toLowerCase() === clean.email
  );

  const now = new Date();
  const initialStatus: AccountDeletionStatus = isSessionVerified
    ? "UNDER_REVIEW"
    : "NEW";
  const initialVerification: VerificationStatus = isSessionVerified
    ? "VERIFIED"
    : "PENDING";

  // 5. Persistence-first DB write + safe active-request deduplication
  let savedRecord: StoredDeletionRecord;
  try {
    await deps.connectDb();

    const existingActive = await deps.findActiveRequestByEmail(clean.email);
    if (existingActive) {
      deps.logEvent("info", "account_deletion_duplicate_active_blocked", {
        referenceId: existingActive.referenceId,
        status: existingActive.status,
      });
      return {
        success: false,
        message:
          "An active account deletion request for this email is already under review. Please check your email for your confirmation details.",
        errorCode: "DUPLICATE_ACTIVE_REQUEST",
      };
    }

    const referenceId = deps.generateRefId();
    savedRecord = await deps.createRequestRecord({
      referenceId,
      name: clean.name,
      email: clean.email,
      accountType: clean.accountType,
      reason: clean.reason,
      additionalFeedback: clean.additionalFeedback,
      status: initialStatus,
      verificationStatus: initialVerification,
      requestedAt: now,
      verifiedAt: isSessionVerified ? now : null,
      processedAt: null,
      adminNotes: "",
      userId: isSessionVerified && sessionUser ? sessionUser.id : null,
      auditLog: [
        {
          action: "REQUEST_SUBMITTED",
          toStatus: initialStatus,
          verificationStatus: initialVerification,
          actorType: isSessionVerified ? "USER" : "SYSTEM",
          actorId: isSessionVerified && sessionUser ? sessionUser.id : "",
          note: isSessionVerified
            ? "Submitted via authenticated session matching registered email."
            : "Submitted via public form; awaiting email ownership verification.",
          timestamp: now,
        },
      ],
    });
  } catch (err) {
    deps.logEvent("error", "account_deletion_db_persistence_failed", {
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
    return {
      success: false,
      message: GENERIC_DELETION_FAILURE,
      errorCode: "DB_ERROR",
    };
  }

  // 6. Schedule email notifications (never fail a persisted request if email fails)
  const verificationToken = isSessionVerified
    ? null
    : deps.createVerifyToken(savedRecord.referenceId, savedRecord.email);

  try {
    await deps.sendNotifications({
      record: savedRecord,
      verificationToken,
    });
  } catch (err) {
    deps.logEvent("error", "account_deletion_notification_dispatch_failed", {
      referenceId: savedRecord.referenceId,
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
  }

  deps.logEvent("info", "account_deletion_request_persisted", {
    referenceId: savedRecord.referenceId,
    status: savedRecord.status,
    verificationStatus: savedRecord.verificationStatus,
  });

  return {
    success: true,
    referenceId: savedRecord.referenceId,
    verificationRequired: !isSessionVerified,
    message: "Your account deletion request has been received.",
  };
}

export interface ReviewTransitionResult {
  success: boolean;
  statusCode: 200 | 400 | 401 | 403 | 404 | 409;
  message: string;
  alreadyProcessed?: boolean;
}

const ALLOWED_ADMIN_TRANSITIONS: Record<
  AccountDeletionStatus,
  readonly AccountDeletionStatus[]
> = {
  NEW: ["UNDER_REVIEW", "REJECTED"],
  UNDER_REVIEW: ["APPROVED", "REJECTED"],
  APPROVED: ["COMPLETED", "REJECTED"],
  REJECTED: [],
  COMPLETED: [],
};

/**
 * Pure administrative review transition guard.
 * Enforces:
 * - Admin authorization must pass before invocation.
 * - Unverified requests cannot move to APPROVED or COMPLETED.
 * - Terminal COMPLETED / REJECTED states are idempotent and cannot re-run deletion.
 */
export function evaluateAdminStatusTransition(params: {
  currentStatus: AccountDeletionStatus;
  verificationStatus: VerificationStatus;
  targetStatus: AccountDeletionStatus;
}): ReviewTransitionResult {
  const { currentStatus, verificationStatus, targetStatus } = params;

  if (currentStatus === targetStatus) {
    return {
      success: true,
      statusCode: 200,
      alreadyProcessed: true,
      message: `Request is already in status ${targetStatus}.`,
    };
  }

  if (currentStatus === "COMPLETED") {
    return {
      success: true,
      statusCode: 200,
      alreadyProcessed: true,
      message: "Request has already been completed.",
    };
  }

  if (
    (targetStatus === "APPROVED" || targetStatus === "COMPLETED") &&
    verificationStatus !== "VERIFIED"
  ) {
    return {
      success: false,
      statusCode: 409,
      message:
        "Cannot approve or complete account deletion before ownership verification is VERIFIED.",
    };
  }

  const allowedTargets = ALLOWED_ADMIN_TRANSITIONS[currentStatus] || [];
  if (!allowedTargets.includes(targetStatus)) {
    return {
      success: false,
      statusCode: 400,
      message: `Invalid status transition from ${currentStatus} to ${targetStatus}.`,
    };
  }

  return {
    success: true,
    statusCode: 200,
    message: `Status updated to ${targetStatus}.`,
  };
}

