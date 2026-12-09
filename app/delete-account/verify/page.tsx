import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { verifyAccountDeletionOwnership } from "@/lib/account-deletion.action";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Verify Account Deletion Request",
  description:
    "Verify ownership of your registered email address for your KavachX account deletion request.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function VerifyDeleteAccountPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  const token = typeof params?.token === "string" ? params.token : "";

  const result = token
    ? await verifyAccountDeletionOwnership(token)
    : {
        success: false,
        message: "Missing verification token.",
      };

  return (
    <main className="min-h-screen bg-white pt-28 pb-24 px-4 md:px-8 text-black">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-[2rem] border border-slate-200 bg-[#fdfdfd] p-8 sm:p-12 shadow-sm">
          <div
            className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border ${
              result.success
                ? "border-cyan-200 bg-cyan-50 text-cyan-700"
                : "border-red-200 bg-red-50 text-red-600"
            }`}
          >
            {result.success ? (
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
            ) : (
              <XCircle className="h-7 w-7" strokeWidth={1.75} />
            )}
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700">
            OWNERSHIP VERIFICATION
          </p>

          <h1 className="mt-3 font-syne text-3xl font-bold tracking-tight text-[#05051A] sm:text-4xl">
            {result.success
              ? result.alreadyVerified
                ? "Email Already Verified"
                : "Email Ownership Verified"
              : "Verification Could Not Be Completed"}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {result.message}
          </p>

          {result.referenceId && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Reference ID
              </span>
              <span className="font-mono text-base font-bold text-[#05051A]">
                {result.referenceId}
              </span>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
            >
              Return to Home
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

