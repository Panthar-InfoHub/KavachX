import { InvestorCTA } from "./InvestorCTA";

export function InvestorContactCTA() {
  return (
    <section
      aria-labelledby="investor-cta-heading"
      className="relative w-full bg-[#F4F7FC] px-4 pb-16 pt-6 sm:px-6 sm:pb-24 lg:px-10 lg:pb-28"
    >
      <div className="relative mx-auto w-full max-w-[1053px] overflow-hidden rounded-[26px] border border-white/[0.06] bg-[#020C1F] px-7 py-12 text-white shadow-[0_24px_60px_rgba(2,12,31,0.16)] sm:rounded-[32px] sm:px-12 sm:py-16 lg:min-h-[401px] lg:px-[64px] lg:py-[72px]">
        {/* Subtle circular outline decoration in upper-right corner */}
        <svg
          viewBox="0 0 420 340"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[280px] w-[340px] select-none opacity-65 sm:h-[340px] sm:w-[420px]"
        >
          <circle
            cx="320"
            cy="10"
            r="150"
            stroke="rgba(148,163,184,0.08)"
            strokeWidth="1.2"
          />
          <circle
            cx="320"
            cy="10"
            r="235"
            stroke="rgba(148,163,184,0.06)"
            strokeWidth="1.2"
          />
          <circle
            cx="320"
            cy="10"
            r="320"
            stroke="rgba(148,163,184,0.04)"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 flex h-full flex-col justify-between gap-10 lg:min-h-[256px] lg:flex-row lg:items-start lg:gap-12">
          {/* Left headline */}
          <h2
            id="investor-cta-heading"
            className="max-w-[560px] bg-[linear-gradient(180deg,#E6E9F0_0%,#B7BDC9_68%,#8C94A6_100%)] bg-clip-text font-syne text-[clamp(2rem,3.9vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.035em] text-transparent lg:self-center"
          >
            <span className="block">Interested in Being Part</span>
            <span className="block">of Our Journey?</span>
          </h2>

          {/* Right paragraph + CTA button */}
          <div className="flex max-w-[300px] flex-col items-start gap-8 lg:min-h-[256px] lg:justify-between">
            <p className="font-sans text-[14px] leading-[1.68] text-[#98A4B8] sm:text-[15px]">
              We welcome conversations with investors who believe in building
              intelligent safety infrastructure for the long term.
            </p>

            <InvestorCTA
              href="/contact"
              label="Get in Touch"
              className="min-w-[186px] shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

