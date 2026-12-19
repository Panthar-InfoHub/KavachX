import React from "react";
import { Cpu, Lock, ShieldCheck } from "lucide-react";

const STORE_PILLARS = [
  {
    label: "Intelligent Safety",
    icon: ShieldCheck,
  },
  {
    label: "Purpose-Built Hardware",
    icon: Cpu,
  },
  {
    label: "Official KavachX Release",
    icon: Lock,
  },
] as const;

/**
 * Subtle informational strip below the empty catalogue state reinforcing
 * KavachX hardware quality and official storefront trust.
 */
export function StoreAssuranceStrip() {
  return (
    <section
      aria-label="KavachX hardware commitment"
      className="max-w-5xl mx-auto mt-6 sm:mt-8"
    >
      <div className="rounded-2xl md:rounded-3xl border border-black/[0.06] bg-white px-6 py-5 sm:px-8 sm:py-6 shadow-[0_2px_16px_rgba(15,23,42,0.02)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <p className="text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
          Built around intelligent safety. Designed for real-world protection.
        </p>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium tracking-wide text-slate-600">
          {STORE_PILLARS.map(({ label, icon: Icon }) => (
            <li key={label} className="inline-flex items-center gap-2">
              <Icon
                aria-hidden="true"
                className="h-4 w-4 text-slate-900 shrink-0"
                strokeWidth={1.75}
              />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

