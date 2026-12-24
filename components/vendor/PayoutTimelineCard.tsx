import { Handshake } from "lucide-react";

const TIMELINE_STEPS = [
  { label: "Install", isFinal: false },
  { label: "Paid", isFinal: false },
  { label: "Month 1", isFinal: false },
  { label: "Month 2", isFinal: false },
  { label: "Month 3", isFinal: false },
  { label: "Every Month", isFinal: true },
];

export function PayoutTimelineCard() {
  return (
    <div className="w-full rounded-[24px] border border-[#E7ECF2] bg-[#F2F5F8] px-5 py-6 sm:px-7 sm:py-7">
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.06em] text-[#475569] sm:text-[11.5px]">
        Your Payout Timeline
      </p>

      <div className="relative mt-6">
        {/* Continuous horizontal connecting track */}
        <div
          aria-hidden="true"
          className="absolute left-[8%] right-[8%] top-[14px] hidden h-[2.5px] bg-[#9BAAC6] sm:block"
        />

        <div className="relative z-10 grid grid-cols-3 gap-y-5 sm:grid-cols-6 sm:gap-y-0">
          {TIMELINE_STEPS.map((step) => (
            <div key={step.label} className="flex flex-col items-center text-center">
              {step.isFinal ? (
                <div className="flex h-7 w-9 items-center justify-center rounded-md bg-[#F2F5F8] text-[#0A1326]">
                  <Handshake className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                </div>
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-[#A6B8D6]" />
                </div>
              )}

              <span className="mt-2.5 whitespace-nowrap font-sans text-[11px] font-medium text-[#475569] sm:text-[12px]">
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
