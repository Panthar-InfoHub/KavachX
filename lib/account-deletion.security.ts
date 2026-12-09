import "server-only";
import crypto from "crypto";

const VERIFICATION_TTL_MS = 48 * 60 * 60 * 1000; // 48 hours

interface VerificationPayload {
  rid: string;
  eh: string;
  exp: number;
}

function getSigningSecret(): string | null {
  const secret =
    process.env.ACCOUNT_DELETION_TOKEN_SECRET?.trim() ||
    process.env.BETTER_AUTH_SECRET?.trim();
  return secret || null;
}

export function hashEmailForToken(email: string): string {
  return crypto
    .createHash("sha256")
    .update(email.trim().toLowerCase())
    .digest("hex");
}

export function generateReferenceId(): string {
  const randomPart = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `DEL-${randomPart}`;
}

/**
 * Generates an HMAC-SHA256 signed email ownership verification token.
 * No raw token or OTP is persisted in the AccountDeletionRequest document.
 */
export function createDeletionVerificationToken(
  referenceId: string,
  email: string,
  now = Date.now()
): string | null {
  const secret = getSigningSecret();
  if (!secret) {
    return null;
  }

  const payload: VerificationPayload = {
    rid: referenceId,
    eh: hashEmailForToken(email),
    exp: now + VERIFICATION_TTL_MS,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export type VerifiedTokenResult =
  | { valid: true; referenceId: string; emailHash: string }
  | {
      valid: false;
      reason: "UNCONFIGURED" | "MALFORMED" | "INVALID_SIGNATURE" | "EXPIRED";
    };

export function verifyDeletionVerificationToken(
  token: string,
  now = Date.now()
): VerifiedTokenResult {
  const secret = getSigningSecret();
  if (!secret) {
    return { valid: false, reason: "UNCONFIGURED" };
  }

  if (!token || typeof token !== "string") {
    return { valid: false, reason: "MALFORMED" };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "MALFORMED" };
  }

  const [encodedPayload, providedSignature] = parts;
  if (!encodedPayload || !providedSignature) {
    return { valid: false, reason: "MALFORMED" };
  }

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSignature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");

  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { valid: false, reason: "INVALID_SIGNATURE" };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as Partial<VerificationPayload>;

    if (
      typeof parsed.rid !== "string" ||
      typeof parsed.eh !== "string" ||
      typeof parsed.exp !== "number"
    ) {
      return { valid: false, reason: "MALFORMED" };
    }

    if (parsed.exp < now) {
      return { valid: false, reason: "EXPIRED" };
    }

    return {
      valid: true,
      referenceId: parsed.rid,
      emailHash: parsed.eh,
    };
  } catch {
    return { valid: false, reason: "MALFORMED" };
  }
}

export function getPublicAppBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.BETTER_AUTH_URL?.trim() ||
    "https://kavachx.io"
  ).replace(/\/+$/, "");
}

