import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Package, ShieldCheck } from "lucide-react";

/**
 * Main storefront catalogue container.
 * Currently displays the intentional upcoming-release empty state and is
 * structured to host the hardware catalogue grid once devices launch.
 */
export function EmptyCatalogue() {
  return (
    <section
      aria-labelledby="store-catalogue-heading"
      className="max-w-5xl mx-auto"
    >
      <div className="bg-[#f4f4f4] border border-black/[0.06] rounded-[2rem] md:rounded-[2.5rem] p-3 sm:p-5 md:p-7">
        <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] border border-black/[0.06] shadow-[0_6px_30px_rgba(15,23,42,0.035)] px-6 py-14 sm:px-10 sm:py-20 md:py-24 flex flex-col items-center text-center">
          {/* Status Label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f6f7f9] px-3.5 py-1.5 mb-8">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-slate-900"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-800">
              COMING SOON
            </span>
          </div>

          {/* Minimal Hardware / Package Illustration */}
          <div
            aria-hidden="true"
            className="relative mb-8 flex items-center justify-center"
          >
            <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-3xl border border-black/[0.08] bg-gradient-to-b from-[#f8f9fb] to-white shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-black/[0.06] bg-white">
                <Package
                  className="h-7 w-7 sm:h-8 sm:w-8 text-slate-900"
                  strokeWidth={1.5}
                />
              </div>
            </div>

            <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-xl bg-black text-white shadow-sm ring-4 ring-white">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
            </div>

            <div className="absolute -bottom-2 -left-2 flex h-7 w-7 items-center justify-center rounded-lg border border-black/10 bg-white text-slate-700 shadow-xs">
              <Cpu className="h-3.5 w-3.5" strokeWidth={1.75} />
            </div>
          </div>

          {/* Empty State Heading */}
          <h2
            id="store-catalogue-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-tight text-slate-950 font-syne mb-4 max-w-lg text-balance"
          >
            Devices will be listed soon.
          </h2>

          {/* Empty State Description */}
          <p className="max-w-lg text-sm sm:text-base text-slate-600 font-normal leading-relaxed mb-9 text-balance">
            We&apos;re preparing something exciting. Our upcoming range of
            intelligent KavachX devices will be available here soon. Stay
            connected for updates.
          </p>

          {/* Navigation Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <Link
              href="/kairos"
              className="group inline-flex min-h-12 w-full sm:w-auto items-center justify-between sm:justify-center gap-4 rounded-full bg-black pl-7 pr-2 py-1.5 text-[15px] font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              <span>Explore Kairos</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 group-hover:scale-105">
                <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-200 group-hover:rotate-0" />
              </span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center rounded-full border border-black/15 bg-white px-7 py-2.5 text-[15px] font-medium text-slate-900 transition-colors hover:border-black/30 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

