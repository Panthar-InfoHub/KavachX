import { escapeHtml } from "@/lib/mailer";
import type {
  AccountDeletionReason,
  AccountDeletionStatus,
  AccountType,
  VerificationStatus,
} from "@/lib/account-deletion.constants";

export interface AdminDeletionEmailParams {
  referenceId: string;
  name: string;
  email: string;
  accountType: AccountType;
  reason: AccountDeletionReason;
  additionalFeedback: string;
  requestedAt: Date;
  status: AccountDeletionStatus;
  verificationStatus: VerificationStatus;
}

export interface UserDeletionEmailParams {
  referenceId: string;
  name: string;
  requestedAt: Date;
  verificationUrl?: string | null;
  alreadyVerified?: boolean;
}

const SHARED_EMAIL_STYLES = `
  body {
    margin: 0;
    padding: 0;
    background-color: #f9fafb;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #111827;
    -webkit-font-smoothing: antialiased;
  }
  .wrapper {
    width: 100%;
    table-layout: fixed;
    background-color: #f9fafb;
    padding: 40px 16px;
  }
  .content {
    max-width: 600px;
    margin: 0 auto;
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  }
  .header {
    padding: 36px 40px 24px;
    text-align: center;
    background-color: #05051a;
    color: #ffffff;
  }
  .brand-logo {
    font-weight: 800;
    font-size: 22px;
    letter-spacing: 0.08em;
    color: #ffffff;
    margin-bottom: 8px;
  }
  .tagline {
    font-size: 13px;
    color: #67e8f9;
    margin: 0;
    letter-spacing: 0.04em;
  }
  .body {
    padding: 36px 40px;
  }
  .field {
    margin-bottom: 20px;
  }
  .label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #6b7280;
    margin-bottom: 6px;
    display: block;
    font-weight: 600;
  }
  .value {
    font-size: 15px;
    color: #111827;
    line-height: 1.6;
  }
  .box {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    padding: 16px 18px;
    font-size: 14px;
    color: #374151;
    line-height: 1.6;
  }
  .status-pill {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 9999px;
    font-size: 12px;
    font-weight: 600;
    background-color: #ecfeff;
    color: #0e7490;
    border: 1px solid #a5f3fc;
  }
  .cta-button {
    display: inline-block;
    margin-top: 16px;
    padding: 12px 24px;
    background-color: #05051a;
    color: #ffffff !important;
    text-decoration: none;
    border-radius: 9999px;
    font-size: 14px;
    font-weight: 600;
  }
  .footer {
    padding: 24px 40px;
    text-align: center;
    background-color: #f8fafc;
    border-top: 1px solid #e5e7eb;
    font-size: 12px;
    color: #64748b;
    line-height: 1.6;
  }
`;

export function formatIstTimestamp(date: Date): string {
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function buildAdminDeletionNotificationHtml(
  params: AdminDeletionEmailParams
): string {
  const safe = {
    referenceId: escapeHtml(params.referenceId),
    name: escapeHtml(params.name),
    email: escapeHtml(params.email),
    accountType: escapeHtml(params.accountType),
    reason: escapeHtml(params.reason),
    feedback: params.additionalFeedback
      ? escapeHtml(params.additionalFeedback).replace(/\n/g, "<br />")
      : "None provided",
    status: escapeHtml(params.status),
    verificationStatus: escapeHtml(params.verificationStatus),
    timestamp: escapeHtml(formatIstTimestamp(params.requestedAt)),
  };

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><style>${SHARED_EMAIL_STYLES}</style></head>
<body>
  <div class="wrapper">
    <div class="content">
      <div class="header">
        <div class="brand-logo">KAVACHX</div>
        <p class="tagline">Account Deletion Request Notification</p>
      </div>
      <div class="body">
        <div class="field">
          <span class="label">Request Reference ID</span>
          <div class="value"><strong>${safe.referenceId}</strong></div>
        </div>
        <div class="field">
          <span class="label">Current Status / Verification</span>
          <div class="value">
            <span class="status-pill">${safe.status}</span>
            &nbsp;
            <span class="status-pill">Verification: ${safe.verificationStatus}</span>
          </div>
        </div>
        <div class="field">
          <span class="label">Full Name</span>
          <div class="value">${safe.name}</div>
        </div>
        <div class="field">
          <span class="label">Registered Email Address</span>
          <div class="value"><a href="mailto:${safe.email}" style="color:#0e7490;text-decoration:underline;">${safe.email}</a></div>
        </div>
        <div class="field">
          <span class="label">Account Type</span>
          <div class="value">${safe.accountType}</div>
        </div>
        <div class="field">
          <span class="label">Selected Deletion Reason</span>
          <div class="value">${safe.reason}</div>
        </div>
        <div class="field">
          <span class="label">Additional Feedback</span>
          <div class="box">${safe.feedback}</div>
        </div>
        <div class="field" style="margin-bottom:0;">
          <span class="label">Administrative Action Required</span>
          <div class="box">
            Reference <strong>${safe.referenceId}</strong> has been logged for review. Confirm ownership verification status is <strong>VERIFIED</strong> before approving or executing any data removal.
          </div>
        </div>
      </div>
      <div class="footer">
        Submitted on ${safe.timestamp} (IST)<br />
        KavachX Privacy &amp; Account Governance System
      </div>
    </div>
  </div>
</body>
</html>`;
}

export function buildUserDeletionConfirmationHtml(
  params: UserDeletionEmailParams
): string {
  const safe = {
    referenceId: escapeHtml(params.referenceId),
    name: escapeHtml(params.name),
    timestamp: escapeHtml(formatIstTimestamp(params.requestedAt)),
    verificationUrl: params.verificationUrl
      ? escapeHtml(params.verificationUrl)
      : null,
  };

  const verificationBlock = safe.verificationUrl
    ? `<div class="box" style="margin-top:24px;text-align:center;background-color:#f0fdfa;border-color:#99f6e4;">
        <span class="label" style="color:#0f766e;">Action Required: Verify Email Ownership</span>
        <p style="margin:6px 0 0;font-size:14px;color:#134e4a;">
          To confirm that you control this email address and move your request (${safe.referenceId}) into review, please verify ownership within 48 hours.
        </p>
        <a href="${safe.verificationUrl}" class="cta-button">Verify Ownership</a>
      </div>`
    : params.alreadyVerified
      ? `<div class="box" style="margin-top:24px;">
          <span class="label">Ownership Status</span>
          <div>Your account session was verified at submission time. Your request is queued for review.</div>
        </div>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><style>${SHARED_EMAIL_STYLES}</style></head>
<body>
  <div class="wrapper">
    <div class="content">
      <div class="header">
        <div class="brand-logo">KAVACHX</div>
        <p class="tagline">Account Deletion Request Received</p>
      </div>
      <div class="body">
        <p class="value" style="margin-top:0;">Hello ${safe.name},</p>
        <p class="value">We have successfully received your account deletion request.</p>
        <p class="value">Our team will review your request and verify your account ownership before proceeding.</p>
        <p class="value"><strong>Your account has not been deleted yet.</strong></p>
        <p class="value">You will receive another notification once your request has been reviewed.</p>
        <p class="value">Thank you for being part of KavachX.</p>

        <div class="box" style="margin-top:24px;">
          <span class="label">Request Summary</span>
          <div><strong>Reference ID:</strong> ${safe.referenceId}</div>
          <div><strong>Submitted On:</strong> ${safe.timestamp} (IST)</div>
        </div>

        ${verificationBlock}
      </div>
      <div class="footer">
        If you did not submit this request, no action will be taken without ownership verification and administrative approval.<br />
        KavachX Support
      </div>
    </div>
  </div>
</body>
</html>`;
}

