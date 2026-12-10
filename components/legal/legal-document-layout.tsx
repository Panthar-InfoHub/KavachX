import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUp, Calendar, FileText } from "lucide-react";
import type { LegalTocItem } from "@/lib/legal-config";

interface LegalDocumentLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  effectiveDate: string;
  lastUpdatedDate: string;
  toc: LegalTocItem[];
  crossLink: {
    label: string;
    href: string;
    description: string;
  };
  showDraftNotice?: boolean;
  children: ReactNode;
}

export function LegalDocumentLayout({
  eyebrow,
  title,
  description,
  effectiveDate,
  lastUpdatedDate,
  toc,
  crossLink,
  showDraftNotice = true,
  children,
}: LegalDocumentLayoutProps) {
  return (
    <div id="top" className="min-h-screen bg-white text-[#05051A] pt-24 pb-24">
      {/* Compact Enterprise Legal Hero */}
      <header className="border-b border-slate-200 bg-[#fdfdfd]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-800">
            <span
              className="h-1.5 w-1.5 rounded-full bg-cyan-600"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </div>

          <h1 className="mt-4 font-syne text-3xl font-bold tracking-tight text-[#05051A] sm:text-5xl">
            {title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
            <div className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-cyan-700" strokeWidth={1.75} />
              <span>
                <strong className="font-semibold text-[#05051A]">
                  Effective Date:
                </strong>{" "}
                {effectiveDate}
              </span>
            </div>
            <div className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-cyan-700" strokeWidth={1.75} />
              <span>
                <strong className="font-semibold text-[#05051A]">
                  Last Updated:
                </strong>{" "}
                {lastUpdatedDate}
              </span>
            </div>
          </div>

          {/* Legal Draft Notice */}
          {showDraftNotice && (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs sm:text-sm leading-relaxed text-amber-950">
              <strong className="font-semibold">Implementation Draft Notice:</strong>{" "}
              Sections marked{" "}
              <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900">
                [REQUIRES LEGAL CONFIRMATION]
              </code>{" "}
              indicate business, entity, retention, or jurisdictional details that
              must be confirmed by legal counsel prior to formal publication.
            </div>
          )}
        </div>
      </header>

      {/* Main Content + Desktop Table of Contents */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 pt-10 md:pt-14">
        {/* Mobile Table of Contents */}
        <details className="mb-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 lg:hidden">
          <summary className="cursor-pointer list-none font-syne text-sm font-semibold text-[#05051A] flex items-center justify-between">
            <span>Table of Contents</span>
            <span className="text-xs font-sans font-medium text-cyan-700">
              {toc.length} sections
            </span>
          </summary>
          <nav aria-label="Table of contents" className="mt-4">
            <ol className="space-y-2 text-sm text-slate-600">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block py-0.5 hover:text-cyan-700 transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar TOC */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-[#fdfdfd] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-800">
                Contents
              </p>
              <nav
                aria-label="Table of contents"
                className="mt-4 max-h-[calc(100vh-14rem)] overflow-y-auto pr-2"
              >
                <ol className="space-y-2.5 text-sm text-slate-600">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block leading-snug hover:text-[#05051A] hover:underline underline-offset-4 decoration-cyan-600 transition-colors"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-xs text-slate-500">{crossLink.description}</p>
                <Link
                  href={crossLink.href}
                  className="mt-2 inline-flex items-center text-sm font-semibold text-cyan-700 hover:text-cyan-900 transition-colors"
                >
                  {crossLink.label} &rarr;
                </Link>
              </div>
            </div>
          </aside>

          {/* Readable Legal Prose Column */}
          <article className="lg:col-span-8 max-w-3xl space-y-10 text-[15px] sm:text-base leading-relaxed text-slate-700">
            {children}

            {/* Back to top & Related Legal Links */}
            <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link
                  href={crossLink.href}
                  className="font-medium text-cyan-700 hover:text-cyan-900 underline underline-offset-4"
                >
                  {crossLink.label}
                </Link>
                <span className="text-slate-300" aria-hidden="true">
                  /
                </span>
                <Link
                  href="/delete-account"
                  className="font-medium text-slate-700 hover:text-[#05051A] underline underline-offset-4"
                >
                  Delete Account
                </Link>
                <span className="text-slate-300" aria-hidden="true">
                  /
                </span>
                <Link
                  href="/contact"
                  className="font-medium text-slate-700 hover:text-[#05051A] underline underline-offset-4"
                >
                  Contact Us
                </Link>
              </div>

              <a
                href="#top"
                className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#05051A] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2"
              >
                <ArrowUp className="h-4 w-4 text-cyan-700" />
                <span>Back to Top</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-b border-slate-100 pb-8 last:border-b-0 last:pb-0 space-y-4"
    >
      <h2 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-[#05051A]">
        {title}
      </h2>
      <div className="space-y-3 text-slate-700">{children}</div>
    </section>
  );
}

export function LegalConfirmationTag({ label }: { label: string }) {
  return (
    <span className="inline-block rounded bg-amber-50 px-1.5 py-0.5 font-mono text-xs font-medium text-amber-900 border border-amber-200">
      {label}
    </span>
  );
}

