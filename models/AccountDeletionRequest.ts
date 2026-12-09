import mongoose, { Schema, Document, Model } from "mongoose";
import {
  ACCOUNT_DELETION_REASONS,
  ACCOUNT_DELETION_STATUSES,
  ACCOUNT_TYPES,
  MAX_EMAIL_LENGTH,
  MAX_FEEDBACK_LENGTH,
  MAX_NAME_LENGTH,
  VERIFICATION_STATUSES,
  type AccountDeletionReason,
  type AccountDeletionStatus,
  type AccountType,
  type VerificationStatus,
} from "@/lib/account-deletion.constants";

export interface IAccountDeletionAuditEntry {
  action: string;
  fromStatus?: AccountDeletionStatus;
  toStatus?: AccountDeletionStatus;
  verificationStatus?: VerificationStatus;
  actorType: "SYSTEM" | "USER" | "ADMIN";
  actorId?: string;
  note?: string;
  timestamp: Date;
}

export interface IAccountDeletionRequest extends Document {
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
  auditLog: IAccountDeletionAuditEntry[];
  createdAt: Date;
  updatedAt: Date;
}

const AuditEntrySchema = new Schema<IAccountDeletionAuditEntry>(
  {
    action: { type: String, required: true, trim: true },
    fromStatus: { type: String, enum: ACCOUNT_DELETION_STATUSES },
    toStatus: { type: String, enum: ACCOUNT_DELETION_STATUSES },
    verificationStatus: { type: String, enum: VERIFICATION_STATUSES },
    actorType: {
      type: String,
      enum: ["SYSTEM", "USER", "ADMIN"],
      required: true,
    },
    actorId: { type: String, trim: true, default: "" },
    note: { type: String, trim: true, maxlength: 500, default: "" },
    timestamp: { type: Date, required: true, default: Date.now },
  },
  { _id: false }
);

const AccountDeletionRequestSchema = new Schema<IAccountDeletionRequest>(
  {
    referenceId: {
      type: String,
      required: [true, "Reference ID is required"],
      unique: true,
      trim: true,
      uppercase: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: [MAX_NAME_LENGTH, "Full name is too long"],
    },
    email: {
      type: String,
      required: [true, "Registered email address is required"],
      trim: true,
      lowercase: true,
      maxlength: [MAX_EMAIL_LENGTH, "Email address is too long"],
    },
    accountType: {
      type: String,
      enum: ACCOUNT_TYPES,
      required: [true, "Account type is required"],
      default: "User",
    },
    reason: {
      type: String,
      enum: ACCOUNT_DELETION_REASONS,
      required: [true, "Deletion reason is required"],
    },
    additionalFeedback: {
      type: String,
      trim: true,
      maxlength: [MAX_FEEDBACK_LENGTH, "Additional feedback exceeds character limit"],
      default: "",
    },
    status: {
      type: String,
      enum: ACCOUNT_DELETION_STATUSES,
      default: "NEW",
      required: true,
    },
    verificationStatus: {
      type: String,
      enum: VERIFICATION_STATUSES,
      default: "PENDING",
      required: true,
    },
    requestedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },
    verifiedAt: {
      type: Date,
      default: null,
    },
    processedAt: {
      type: Date,
      default: null,
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },
    userId: {
      type: String,
      trim: true,
      default: null,
    },
    auditLog: {
      type: [AuditEntrySchema],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: "accountdeletionrequests",
  }
);

AccountDeletionRequestSchema.index({ email: 1, status: 1, requestedAt: -1 });
AccountDeletionRequestSchema.index({ status: 1, verificationStatus: 1, createdAt: -1 });

const AccountDeletionRequest: Model<IAccountDeletionRequest> =
  mongoose.models.AccountDeletionRequest ||
  mongoose.model<IAccountDeletionRequest>(
    "AccountDeletionRequest",
    AccountDeletionRequestSchema
  );

export default AccountDeletionRequest;

