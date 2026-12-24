"use client";

import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useVendorRegistration } from "@/components/vendor-registration-context";
import { PartnerEconomicsBadge } from "./PartnerEconomicsBadge";
import { VendorMetrics } from "./VendorMetrics";
import { DirectRevenueCard } from "./DirectRevenueCard";
import { RecurringRevenueCard } from "./RecurringRevenueCard";
import { PayoutTimelineCard } from "./PayoutTimelineCard";

export function VendorHero() {
  const { openVendorRegistration } = useVendorRegistration();

  return (
    <section
      aria-labelledby="vendor-hero-heading"
      className="relative flex min-h-[calc(100svh-84px)] w-full items-center overflow-hidden bg-[linear-gradient(135deg,#F8FAFD_0%,#FFFFFF_45%,#F5F8FC_100%)] pt-[84px] text-[#0A1326] lg:pt-[91px]"
    >
      <div className="mx-auto w-full max-w-[1422px] px-6 py-12 sm:px-10 sm:py-16 lg:px-[96px] lg:py-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.02fr_1.08fr] lg:gap-[60px]">
          {/* Left Content Column */}
          <div className="flex flex-col items-start">
            <PartnerEconomicsBadge />

            <h1
              id="vendor-hero-heading"
              className="mt-7 font-syne text-[clamp(2.45rem,4.7vw,4.35rem)] font-semibold leading-[1.01] tracking-[-0.04em] text-[#0A1326] sm:mt-8"
            >
              <span className="block">One Install.</span>
              <span className="block">Endless Returns.</span>
            </h1>

            <p className="mt-6 max-w-[470px] font-sans text-[15.5px] leading-[1.64] text-[#475569] sm:mt-7 sm:text-[17px]">
              Transform single transactions into a compounding portfolio. Earn a
              robust upfront margin, then secure your future with ongoing
              monthly revenue.
            </p>

            <button
              type="button"
              onClick={() => {
                trackEvent({
                  name: "cta_click",
                  params: {
                    cta_name: "become_partner_modal",
                    cta_location: "vendor_hero",
                  },
                });
                openVendorRegistration();
              }}
              className="group mt-9 inline-flex h-[54px] cursor-pointer items-center gap-3 rounded-full bg-[#0A1326] px-7 font-sans text-[14.5px] font-semibold tracking-[-0.01em] text-white shadow-[0_12px_28px_rgba(10,19,38,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#13203B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1326]/40 focus-visible:ring-offset-2 sm:mt-10"
            >
              <span>Become a Partner</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <div className="w-full max-w-[470px]">
              <VendorMetrics />
            </div>
          </div>

          {/* Right Column: Side-by-side Direct & Recurring cards + Payout Timeline */}
          <div className="flex w-full flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.22fr_0.9fr]">
              <DirectRevenueCard />
              <RecurringRevenueCard />
            </div>

            <PayoutTimelineCard />
          </div>
        </div>
      </div>
    </section>
  );
}
