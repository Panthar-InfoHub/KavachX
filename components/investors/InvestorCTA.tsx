"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface InvestorCTAProps {
  href: string;
  label: string;
  className?: string;
}

export function InvestorCTA({ href, label, className }: InvestorCTAProps) {
  return (
    <Link
      href={href}
      onClick={(e) => {
        if (href.startsWith("#")) {
          const target = document.getElementById(href.slice(1));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }}
      className={cn(
        "group inline-flex h-[54px] min-w-[218px] items-center justify-between gap-5 rounded-full border border-[#DDE3EC] bg-white pl-[26px] pr-[7px] font-sans text-[14.5px] font-semibold tracking-[-0.01em] text-[#11182A] shadow-[0_12px_30px_rgba(36,52,86,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(36,52,86,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11182A]/30 focus-visible:ring-offset-2",
        className
      )}
    >
      <span className="whitespace-nowrap">{label}</span>
      <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#0C1426] text-white transition-transform duration-200 group-hover:scale-[1.04]">
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3 10L10 3M10 8.8V3H4.2"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}

