import { Check } from "lucide-react";

export function DirectRevenueCard() {
  return (
    <article className="relative flex h-full flex-col items-center justify-between overflow-hidden rounded-[24px] border border-[#E7ECF2] bg-[#F2F5F8] px-5 pb-6 pt-7 text-center sm:px-6 sm:pt-8">
      {/* Tilted floating inner card with subtle backing ghost plate */}
      <div className="relative w-full max-w-[244px] pb-4 pt-1">
        <div
          aria-hidden="true"
          className="absolute inset-x-3 bottom-3 top-4 rounded-[18px] bg-[#E3E8EE]/90"
        />

        <div className="relative -rotate-[2deg] rounded-[18px] border border-[#EAEEF4] bg-white p-4 text-left shadow-[0_14px_30px_rgba(15,23,42,0.08)]">
          {/* Inner header */}
          <div className="flex items-center gap-2.5 border-b border-[#EEF2F6] pb-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border border-[#EAEFF5] bg-[#F8FAFC] text-[13px] font-semibold text-[#0A1326] shadow-xs">
              ₹
            </span>
            <span className="font-sans text-[12.5px] font-semibold tracking-[-0.01em] text-[#0A1326]">
              Hardware payout
            </span>
          </div>

          {/* Inner metric row */}
          <div className="mt-3.5 flex items-center justify-between gap-2">
            <div>
              <p className="font-sans text-[23px] font-bold leading-none tracking-[-0.03em] text-[#0A1326]">
                20%
              </p>
              <p className="mt-1.5 font-sans text-[11px] text-[#64748B]">
                Upfront margin
              </p>
            </div>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F1F4F8] text-[#0A1326]">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Floating Paid instantly pill */}
        <div className="absolute bottom-0 right-1 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#EAEEF4] bg-white px-3 py-1 shadow-[0_6px_16px_rgba(15,23,42,0.09)]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-black" />
          <span className="whitespace-nowrap font-sans text-[10.5px] font-semibold text-[#0A1326]">
            Paid instantly
          </span>
        </div>
      </div>

      {/* Card footer title */}
      <div className="mt-4">
        <h2 className="font-syne text-[26px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A1326] sm:text-[28px]">
          Direct
        </h2>
        <p className="mt-1 font-sans text-[12.5px] text-[#64748B]">
          Hardware Commission
        </p>
      </div>
    </article>
  );
}
