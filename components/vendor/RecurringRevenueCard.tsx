import { RefreshCw } from "lucide-react";

const REVENUE_BARS = Array.from({ length: 11 }, (_, i) => i);

export function RecurringRevenueCard() {
  return (
    <article className="relative flex h-full flex-col items-center justify-between overflow-hidden rounded-[24px] border border-[#E7ECF2] bg-[#F2F5F8] px-4 pb-6 pt-7 text-center sm:px-5 sm:pt-8">
      {/* Tilted floating inner card with subtle backing ghost plate */}
      <div className="relative w-full max-w-[202px] pb-4 pt-1">
        <div
          aria-hidden="true"
          className="absolute inset-x-3 bottom-3 top-4 rounded-[18px] bg-[#E3E8EE]/90"
        />

        <div className="relative rotate-[2deg] rounded-[18px] border border-[#EAEEF4] bg-white p-3.5 text-left shadow-[0_14px_30px_rgba(15,23,42,0.08)]">
          {/* Inner header */}
          <div className="flex items-center gap-2 border-b border-[#EEF2F6] pb-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border border-[#EAEFF5] bg-[#F8FAFC] text-[#0A1326] shadow-xs">
              <RefreshCw className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="font-sans text-[12.5px] font-semibold tracking-[-0.01em] text-[#0A1326]">
              Subscription
            </span>
          </div>

          {/* Inner revenue bar strip */}
          <div className="mt-3">
            <p className="font-sans text-[11px] text-[#64748B]">
              Monthly revenue
            </p>
            <div className="mt-2 flex items-center gap-[3.5px]" aria-hidden="true">
              {REVENUE_BARS.map((bar) => (
                <span
                  key={bar}
                  className="h-[12px] flex-1 rounded-[2px] bg-[#0A0F1A]"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Floating Paid monthly pill */}
        <div className="absolute bottom-0 right-0 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#EAEEF4] bg-white px-3 py-1 shadow-[0_6px_16px_rgba(15,23,42,0.09)]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-black" />
          <span className="whitespace-nowrap font-sans text-[10.5px] font-semibold text-[#0A1326]">
            Paid monthly
          </span>
        </div>
      </div>

      {/* Card footer title */}
      <div className="mt-4">
        <h2 className="font-syne text-[26px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A1326] sm:text-[28px]">
          Recurring
        </h2>
        <p className="mt-1 font-sans text-[12.5px] text-[#64748B]">
          Software Subscriptions
        </p>
      </div>
    </article>
  );
}
