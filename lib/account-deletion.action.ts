"use server";

import crypto from "crypto";
import { after } from "next/server";
import { headers } from "next/headers";
import connectDB from "@/lib/mongodb";
import AccountDeletionRequest from "@/models/AccountDeletionRequest";
import { getAdminRecipient, getTransporter, sendMailSafe } from "@/lib/mailer";
import {
  type AccountDeletionActionResult,
  type AccountDeletionFormInput,
  type AccountDeletionStatus,
} from "@/lib/account-deletion.constants";
import {
  createDeletionVerificationToken,
  generateReferenceId,
  getPublicAppBaseUrl,
  hashEmailForToken,
  verifyDeletionVerificationToken,
} from "@/lib/account-deletion.security";
import {
  buildAdminDeletionNotificationHtml,
  buildUserDeletionConfirmationHtml,
} from "@/lib/account-deletion.emails";
import {
  evaluateAdminStatusTransition,
  GENERIC_DELETION_FAILURE,
  processAccountDeletionRequest,
  type ReviewTransitionResult,
} from "@/lib/account-deletion.service";

function structuredLog(
  level: "info" | "warn" | "error",
  event: string,
  meta?: Record<string, unknown>
) {
  const entry = JSON.stringify({
    scope: "account-deletion",
    level,
    event,
    timestamp: new Date().toISOString(),
    ...meta,
  });
  if (level === "error") {
    console.error(entry);
  } else if (level === "warn") {
    console.warn(entry);
  } else {
    console.info(entry);
  }
}

async function getClientIpHash(): Promise<string> {
  try {
    const hdrs = await headers();
    const forwarded = hdrs.get("x-forwarded-for");
    const realIp = hdrs.get("x-real-ip");
    const rawIp =
      forwarded?.split(",")[0]?.trim() || realIp?.trim() || "unknown-client";
    return crypto.createHash("sha256").update(rawIp).digest("hex").slice(0, 24);
  } catch {
    return "unknown-client";
  }
}

export async function requestAccountDeletionAction(
  input: AccountDeletionFormInput
): Promise<AccountDeletionActionResult> {
  try {
    const clientIpHash = await getClientIpHash();
    const normalizedEmail =
      typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
    const emailHash = normalizedEmail
      ? hashEmailForToken(normalizedEmail)
      : "empty-email";

    return await processAccountDeletionRequest(input, {
      clientIpHash,
      emailHash,
      getAuthenticatedUser: async () => {
        if (!process.env.MONGODB_URI) return null;
        const { getAuth } = await import("@/lib/auth");
        const auth = await getAuth();
        const session = await auth.api.getSession({
          headers: await headers(),
        });
        if (!session?.user?.id || !session?.user?.email) {
          return null;
        }
        return {
          id: String(session.user.id),
          email: String(session.user.email),
        };
      },
      connectDb: async () => {
        await connectDB();
      },
      findActiveRequestByEmail: async (email) => {
        const existing = await AccountDeletionRequest.findOne({
          email,
          status: { $in: ["NEW", "UNDER_REVIEW", "APPROVED"] },
        })
          .sort({ requestedAt: -1 })
          .lean();

        if (!existing) return null;
        return {
          referenceId: existing.referenceId,
          name: existing.name,
          email: existing.email,
          accountType: existing.accountType,
          reason: existing.reason,
          additionalFeedback: existing.additionalFeedback,
          status: existing.status,
          verificationStatus: existing.verificationStatus,
          requestedAt: existing.requestedAt,
          verifiedAt: existing.verifiedAt,
          processedAt: existing.processedAt,
          adminNotes: existing.adminNotes,
          userId: existing.userId,
          auditLog: existing.auditLog || [],
        };
      },
      createRequestRecord: async (record) => {
        const created = await AccountDeletionRequest.create(record);
        return {
          referenceId: created.referenceId,
          name: created.name,
          email: created.email,
          accountType: created.accountType,
          reason: created.reason,
          additionalFeedback: created.additionalFeedback,
          status: created.status,
          verificationStatus: created.verificationStatus,
          requestedAt: created.requestedAt,
          verifiedAt: created.verifiedAt,
          processedAt: created.processedAt,
          adminNotes: created.adminNotes,
          userId: created.userId,
          auditLog: created.auditLog || [],
        };
      },
      generateRefId: generateReferenceId,
      createVerifyToken: (referenceId, email) =>
        createDeletionVerificationToken(referenceId, email),
      sendNotifications: async ({ record, verificationToken }) => {
        if (!getTransporter()) {
          structuredLog("warn", "smtp_unconfigured_email_skipped", {
            referenceId: record.referenceId,
          });
          return;
        }

        const baseUrl = getPublicAppBaseUrl();
        const verificationUrl = verificationToken
          ? `${baseUrl}/delete-account/verify?token=${encodeURIComponent(verificationToken)}`
          : null;

        const adminHtml = buildAdminDeletionNotificationHtml({
          referenceId: record.referenceId,
          name: record.name,
          email: record.email,
          accountType: record.accountType,
          reason: record.reason,
          additionalFeedback: record.additionalFeedback,
          requestedAt: record.requestedAt,
          status: record.status,
          verificationStatus: record.verificationStatus,
        });

        const userHtml = buildUserDeletionConfirmationHtml({
          referenceId: record.referenceId,
          name: record.name,
          requestedAt: record.requestedAt,
          verificationUrl,
          alreadyVerified: record.verificationStatus === "VERIFIED",
        });

        const adminMail = {
          from: process.env.EMAIL_USER,
          to: getAdminRecipient(),
          replyTo: record.email,
          subject: "New Account Deletion Request – KavachX",
          html: adminHtml,
        };

        const userMail = {
          from: process.env.EMAIL_USER,
          to: record.email,
          subject: "KavachX – Account Deletion Request Received",
          html: userHtml,
        };

        after(async () => {
          const [adminSent, userSent] = await Promise.all([
            sendMailSafe("[account-deletion] admin notification", adminMail),
            sendMailSafe("[account-deletion] user confirmation", userMail),
          ]);
          if (!adminSent || !userSent) {
            structuredLog("error", "account_deletion_email_partial_failure", {
              referenceId: record.referenceId,
              adminSent,
              userSent,
            });
          }
        });
      },
      logEvent: structuredLog,
    });
  } catch (err) {
    structuredLog("error", "account_deletion_unhandled_error", {
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
    return {
      success: false,
      message: GENERIC_DELETION_FAILURE,
      errorCode: "SERVER_ERROR",
    };
  }
}

export interface VerifyOwnershipResult {
  success: boolean;
  alreadyVerified?: boolean;
  referenceId?: string;
  status?: AccountDeletionStatus;
  message: string;
}

export async function verifyAccountDeletionOwnership(
  token: string
): Promise<VerifyOwnershipResult> {
  const tokenCheck = verifyDeletionVerificationToken(token);
  if (!tokenCheck.valid) {
    return {
      success: false,
      message:
        tokenCheck.reason === "EXPIRED"
          ? "This verification link has expired. Please contact support or submit a new request once the previous one closes."
          : "This verification link is invalid or malformed.",
    };
  }

  try {
    await connectDB();

    const doc = await AccountDeletionRequest.findOne({
      referenceId: tokenCheck.referenceId,
    });

    if (!doc) {
      return {
        success: false,
        message: "Account deletion request not found.",
      };
    }

    if (hashEmailForToken(doc.email) !== tokenCheck.emailHash) {
      return {
        success: false,
        message: "Verification token does not match this request.",
      };
    }

    if (doc.status === "REJECTED" || doc.status === "COMPLETED") {
      return {
        success: false,
        referenceId: doc.referenceId,
        status: doc.status,
        message: "This request has already been closed.",
      };
    }

    if (doc.verificationStatus === "VERIFIED") {
      return {
        success: true,
        alreadyVerified: true,
        referenceId: doc.referenceId,
        status: doc.status,
        message:
          "Your email ownership has already been verified. Your request is under review.",
      };
    }

    const now = new Date();
    const nextStatus: AccountDeletionStatus =
      doc.status === "NEW" ? "UNDER_REVIEW" : doc.status;

    const updated = await AccountDeletionRequest.findOneAndUpdate(
      {
        referenceId: doc.referenceId,
        verificationStatus: "PENDING",
        status: { $in: ["NEW", "UNDER_REVIEW"] },
      },
      {
        $set: {
          verificationStatus: "VERIFIED",
          verifiedAt: now,
          status: nextStatus,
        },
        $push: {
          auditLog: {
            action: "OWNERSHIP_VERIFIED",
            fromStatus: doc.status,
            toStatus: nextStatus,
            verificationStatus: "VERIFIED",
            actorType: "USER",
            note: "Email ownership verified via signed verification link.",
            timestamp: now,
          },
        },
      },
      { new: true }
    );

    if (!updated) {
      return {
        success: true,
        alreadyVerified: true,
        referenceId: doc.referenceId,
        status: doc.status,
        message: "Your email ownership has already been verified.",
      };
    }

    structuredLog("info", "account_deletion_ownership_verified", {
      referenceId: updated.referenceId,
      status: updated.status,
    });

    return {
      success: true,
      alreadyVerified: false,
      referenceId: updated.referenceId,
      status: updated.status,
      message:
        "Email ownership verified. Your request is now queued for administrative review.",
    };
  } catch (err) {
    structuredLog("error", "account_deletion_verification_error", {
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
    return {
      success: false,
      message: "Unable to verify your request right now. Please try again later.",
    };
  }
}

export async function reviewAccountDeletionAction(params: {
  referenceId: string;
  targetStatus: AccountDeletionStatus;
  adminNotes?: string;
}): Promise<ReviewTransitionResult> {
  if (!process.env.MONGODB_URI) {
    return {
      success: false,
      statusCode: 401,
      message: "Unauthorized: Authentication service unavailable",
    };
  }
  const { requireAdmin } = await import("@/lib/admin");
  const authResult = await requireAdmin();
  if (!authResult.authorized) {
    return {
      success: false,
      statusCode: authResult.status,
      message: authResult.error,
    };
  }

  try {
    await connectDB();

    const doc = await AccountDeletionRequest.findOne({
      referenceId: params.referenceId?.trim().toUpperCase(),
    });

    if (!doc) {
      return {
        success: false,
        statusCode: 404,
        message: "Account deletion request not found.",
      };
    }

    const evaluation = evaluateAdminStatusTransition({
      currentStatus: doc.status,
      verificationStatus: doc.verificationStatus,
      targetStatus: params.targetStatus,
    });

    if (!evaluation.success || evaluation.alreadyProcessed) {
      return evaluation;
    }

    const now = new Date();
    const previousStatus = doc.status;
    const cleanNote = params.adminNotes?.trim().slice(0, 500) || "";

    doc.status = params.targetStatus;
    if (cleanNote) {
      doc.adminNotes = cleanNote;
    }
    if (
      params.targetStatus === "COMPLETED" ||
      params.targetStatus === "REJECTED"
    ) {
      doc.processedAt = now;
    }

    doc.auditLog.push({
      action: `ADMIN_STATUS_${params.targetStatus}`,
      fromStatus: previousStatus,
      toStatus: params.targetStatus,
      verificationStatus: doc.verificationStatus,
      actorType: "ADMIN",
      actorId: String(authResult.user.email || ""),
      note: cleanNote,
      timestamp: now,
    });

    await doc.save();

    structuredLog("info", "account_deletion_admin_status_updated", {
      referenceId: doc.referenceId,
      targetStatus: params.targetStatus,
    });

    return evaluation;
  } catch (err) {
    structuredLog("error", "account_deletion_admin_review_error", {
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
    return {
      success: false,
      statusCode: 400,
      message: "Unable to update account deletion request.",
    };
  }
}
