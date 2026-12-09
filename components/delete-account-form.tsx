"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MailCheck,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";
import {
  ACCOUNT_DELETION_REASONS,
  ACCOUNT_TYPES,
  EMAIL_REGEX,
  MAX_FEEDBACK_LENGTH,
  MAX_NAME_LENGTH,
  type AccountDeletionReason,
  type AccountType,
} from "@/lib/account-deletion.constants";
import { requestAccountDeletionAction } from "@/lib/account-deletion.action";
import { trackEvent } from "@/lib/analytics";

interface ConfirmationState {
  referenceId?: string;
  verificationRequired?: boolean;
}

export default function DeleteAccountForm() {
  const [isPending, startTransition] = useTransition();
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(
    null
  );
  const submittingLockRef = useRef(false);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      accountType: "User" as AccountType,
      reason: "" as AccountDeletionReason | "",
      additionalFeedback: "",
      confirmed: false,
      website: "",
    },
    onSubmit: async ({ value }) => {
      if (submittingLockRef.current) return;

      const trimmedName = value.name.trim();
      const normalizedEmail = value.email.trim().toLowerCase();
      const trimmedFeedback = value.additionalFeedback.trim();

      if (!trimmedName) {
        toast.warning("Please enter your full name.");
        return;
      }
      if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
        toast.warning("Please enter a valid registered email address.");
        return;
      }
      if (!value.reason) {
        toast.warning("Please select a reason for account deletion.");
        return;
      }
      if (!value.confirmed) {
        toast.warning(
          "Please confirm that you understand the verification and review process."
        );
        return;
      }

      submittingLockRef.current = true;
      setSubmissionError(null);

      startTransition(async () => {
        try {
          const res = await requestAccountDeletionAction({
            name: trimmedName,
            email: normalizedEmail,
            accountType: value.accountType,
            reason: value.reason,
            additionalFeedback: trimmedFeedback,
            confirmed: value.confirmed,
            website: value.website,
          });

          if (res.success) {
            trackEvent({
              name: "account_deletion_request",
              params: {
                form_name: "account_deletion",
                status: "success",
              },
            });
            toast.success(
              res.message || "Your account deletion request has been received."
            );
            setConfirmation({
              referenceId: res.referenceId,
              verificationRequired: res.verificationRequired,
            });
            form.reset();
          } else {
            trackEvent({
              name: "form_error",
              params: {
                form_name: "account_deletion",
                error_type: "submission_failed",
              },
            });
            const errMsg =
              res.message ||
              "Unable to process your request. Please try again.";
            setSubmissionError(errMsg);
            toast.error(errMsg);
          }
        } catch {
          trackEvent({
            name: "form_error",
            params: {
              form_name: "account_deletion",
              error_type: "network_or_server_error",
            },
          });
          const errMsg =
            "Network or server error. Your entered details have been preserved—please try again.";
          setSubmissionError(errMsg);
          toast.error(errMsg);
        } finally {
          submittingLockRef.current = false;
        }
      });
    },
  });

  if (confirmation) {
    return (
      <section className="w-full bg-white pt-10 pb-24 px-4 md:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-[2rem] border border-slate-200 bg-[#fdfdfd] p-8 sm:p-12 shadow-sm">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-200 bg-cyan-50 text-cyan-700">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700">
              REQUEST CONFIRMED
            </p>
            <h1 className="mt-3 font-syne text-3xl font-bold tracking-tight text-[#05051A] sm:text-4xl">
              Your Request Has Been Received.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We&apos;ve received your account deletion request. Our team will
              verify your information and review your request before
              proceeding.
            </p>

            <div className="mt-6 rounded-2xl border border-cyan-200/80 bg-cyan-50/70 p-5 text-sm text-[#05051A]">
              <div className="flex items-start gap-3">
                <MailCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700"
                  strokeWidth={1.75}
                />
                <div className="space-y-1.5">
                  <p className="font-semibold">
                    Your account has not been deleted yet.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    {confirmation.verificationRequired
                      ? "We have sent a confirmation email with an ownership verification link to your registered email address. Complete that verification step to move your request into administrative review."
                      : "Your account ownership was verified via your active session. Our team will notify you once the review is complete."}
                  </p>
                </div>
              </div>
            </div>

            {confirmation.referenceId && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Request Reference ID
                </span>
                <span className="font-mono text-base font-bold tracking-wider text-[#05051A]">
                  {confirmation.referenceId}
                </span>
              </div>
            )}

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2"
              >
                Return to Home
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2 cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white pt-10 pb-24 px-4 md:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-800">
            <span
              className="h-1.5 w-1.5 rounded-full bg-cyan-600"
              aria-hidden="true"
            />
            <span>ACCOUNT MANAGEMENT</span>
          </div>

          <h1 className="mt-5 font-syne text-3xl font-bold tracking-tight text-[#05051A] leading-tight sm:text-5xl">
            Request Account Deletion
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            We&apos;re sorry to see you go. If you wish to leave KavachX, you
            can submit an account deletion request using the form below.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-700">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700"
              strokeWidth={1.75}
            />
            <p className="leading-relaxed">
              Your request will be reviewed and verified before your account and
              eligible associated data are deleted.
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-10 md:p-12 shadow-[0_10px_40px_rgba(5,5,26,0.04)]">
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-8"
          >
            {/* Anti-bot honeypot field */}
            <form.Field name="website">
              {(field) => (
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="delete-website">Website</label>
                  <input
                    id="delete-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </div>
              )}
            </form.Field>

            {/* Name & Email Row */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <form.Field
                name="name"
                validators={{
                  onChange: ({ value }) => {
                    const trimmed = value.trim();
                    if (!trimmed) return "Full name is required.";
                    if (trimmed.length > MAX_NAME_LENGTH) {
                      return `Full name must be ${MAX_NAME_LENGTH} characters or fewer.`;
                    }
                    return undefined;
                  },
                }}
              >
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="delete-name"
                      className="text-sm font-semibold text-[#05051A]"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="delete-name"
                      type="text"
                      required
                      autoComplete="name"
                      maxLength={MAX_NAME_LENGTH}
                      placeholder="Enter your full name"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      aria-invalid={
                        field.state.meta.isTouched &&
                        field.state.meta.errors.length > 0
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-3 text-sm text-[#05051A] placeholder-slate-400 transition-colors focus:border-cyan-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    />
                    {field.state.meta.isTouched &&
                      field.state.meta.errors.length > 0 && (
                        <span className="text-xs font-medium text-red-600">
                          {field.state.meta.errors.join(", ")}
                        </span>
                      )}
                  </div>
                )}
              </form.Field>

              <form.Field
                name="email"
                validators={{
                  onChange: ({ value }) => {
                    const trimmed = value.trim();
                    if (!trimmed) return "Registered email address is required.";
                    if (!EMAIL_REGEX.test(trimmed)) {
                      return "Please enter a valid email address.";
                    }
                    return undefined;
                  },
                }}
              >
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="delete-email"
                      className="text-sm font-semibold text-[#05051A]"
                    >
                      Registered Email Address{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="delete-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      aria-describedby="delete-email-hint"
                      aria-invalid={
                        field.state.meta.isTouched &&
                        field.state.meta.errors.length > 0
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-3 text-sm text-[#05051A] placeholder-slate-400 transition-colors focus:border-cyan-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    />
                    <p
                      id="delete-email-hint"
                      className="text-xs text-slate-500"
                    >
                      Provide the email address associated with your KavachX
                      account.
                    </p>
                    {field.state.meta.isTouched &&
                      field.state.meta.errors.length > 0 && (
                        <span className="text-xs font-medium text-red-600">
                          {field.state.meta.errors.join(", ")}
                        </span>
                      )}
                  </div>
                )}
              </form.Field>
            </div>

            {/* Account Type */}
            <form.Field
              name="accountType"
              validators={{
                onChange: ({ value }) =>
                  ACCOUNT_TYPES.includes(value)
                    ? undefined
                    : "Please select a valid account type.",
              }}
            >
              {(field) => (
                <fieldset className="space-y-3">
                  <legend className="text-sm font-semibold text-[#05051A]">
                    Account Type <span className="text-red-500">*</span>
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ACCOUNT_TYPES.map((type) => {
                      const isSelected = field.state.value === type;
                      return (
                        <label
                          key={type}
                          className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                            isSelected
                              ? "border-cyan-600 bg-cyan-50/60 text-[#05051A] ring-1 ring-cyan-600/30"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <span>{type}</span>
                          <input
                            type="radio"
                            name="accountType"
                            value={type}
                            checked={isSelected}
                            onChange={() => field.handleChange(type)}
                            className="h-4 w-4 accent-cyan-700"
                          />
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}
            </form.Field>

            {/* Reason for Account Deletion */}
            <form.Field
              name="reason"
              validators={{
                onChange: ({ value }) =>
                  value
                    ? undefined
                    : "Please select a reason for deleting your account.",
              }}
            >
              {(field) => (
                <fieldset className="space-y-3">
                  <legend className="text-sm font-semibold text-[#05051A]">
                    Reason for Account Deletion{" "}
                    <span className="text-red-500">*</span>
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5">
                    {ACCOUNT_DELETION_REASONS.map((reasonOption) => {
                      const isSelected = field.state.value === reasonOption;
                      return (
                        <label
                          key={reasonOption}
                          className={`flex cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3 text-sm transition-all ${
                            isSelected
                              ? "border-cyan-600 bg-cyan-50/60 text-[#05051A] font-medium ring-1 ring-cyan-600/30"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="deletionReason"
                            value={reasonOption}
                            checked={isSelected}
                            onChange={() => {
                              field.handleChange(reasonOption);
                              field.handleBlur();
                            }}
                            className="h-4 w-4 shrink-0 accent-cyan-700"
                          />
                          <span>{reasonOption}</span>
                        </label>
                      );
                    })}
                  </div>
                  {field.state.meta.isTouched &&
                    field.state.meta.errors.length > 0 && (
                      <span className="block text-xs font-medium text-red-600">
                        {field.state.meta.errors.join(", ")}
                      </span>
                    )}
                </fieldset>
              )}
            </form.Field>

            {/* Additional Feedback */}
            <form.Field
              name="additionalFeedback"
              validators={{
                onChange: ({ value }) =>
                  value.trim().length > MAX_FEEDBACK_LENGTH
                    ? `Additional feedback must be ${MAX_FEEDBACK_LENGTH} characters or fewer.`
                    : undefined,
              }}
            >
              {(field) => (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="delete-feedback"
                      className="text-sm font-semibold text-[#05051A]"
                    >
                      Additional Feedback{" "}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </label>
                    <span className="text-xs text-slate-400">
                      {field.state.value.length} / {MAX_FEEDBACK_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="delete-feedback"
                    rows={4}
                    maxLength={MAX_FEEDBACK_LENGTH}
                    placeholder="Share any context or details you would like our team to know..."
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-3 text-sm text-[#05051A] placeholder-slate-400 transition-colors focus:border-cyan-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 resize-y"
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="text-xs font-medium text-red-600">
                      {field.state.meta.errors.join(", ")}
                    </span>
                  )}
                </div>
              )}
            </form.Field>

            {/* Confirmation Checkbox */}
            <form.Field
              name="confirmed"
              validators={{
                onChange: ({ value }) =>
                  value
                    ? undefined
                    : "You must confirm that you understand the deletion review process.",
              }}
            >
              {(field) => (
                <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                  <label
                    htmlFor="delete-confirmed"
                    className="flex cursor-pointer items-start gap-3.5 text-sm leading-relaxed text-slate-700"
                  >
                    <input
                      id="delete-confirmed"
                      type="checkbox"
                      checked={field.state.value}
                      onChange={(e) => {
                        field.handleChange(e.target.checked);
                        field.handleBlur();
                      }}
                      className="mt-1 h-4 w-4 shrink-0 rounded accent-cyan-700"
                    />
                    <span>
                      I understand that submitting this request will initiate
                      the account deletion review process. My account will not
                      be deleted until my identity has been verified and the
                      request has been approved.{" "}
                      <span className="text-red-500">*</span>
                    </span>
                  </label>
                  {field.state.meta.isTouched &&
                    field.state.meta.errors.length > 0 && (
                      <span className="block pl-7 text-xs font-medium text-red-600">
                        {field.state.meta.errors.join(", ")}
                      </span>
                    )}
                </div>
              )}
            </form.Field>

            {/* Server / Network Error Alert */}
            {submissionError && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submissionError}</span>
              </div>
            )}

            {/* Submit Button */}
            <form.Subscribe
              selector={(state) =>
                [state.canSubmit, state.isSubmitting, state.values] as const
              }
            >
              {([canSubmit, isSubmitting, values]) => {
                const isFormValid = Boolean(
                  values.name.trim() &&
                    values.name.trim().length <= MAX_NAME_LENGTH &&
                    values.email.trim() &&
                    EMAIL_REGEX.test(values.email.trim()) &&
                    ACCOUNT_TYPES.includes(values.accountType) &&
                    values.reason &&
                    values.additionalFeedback.trim().length <=
                      MAX_FEEDBACK_LENGTH &&
                    values.confirmed
                );

                const disabled = Boolean(
                  !canSubmit || !isFormValid || isSubmitting || isPending
                );

                return (
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={disabled}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-black px-8 py-4 text-[15px] font-medium text-white transition-all hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                    >
                      {isPending || isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Processing Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Deletion Request</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                );
              }}
            </form.Subscribe>
          </form>
        </div>
      </div>
    </section>
  );
}

