import { InvestorCTA } from "./InvestorCTA";

export function InvestorHero() {
  return (
    <section
      aria-labelledby="investors-hero-heading"
      className="relative isolate flex min-h-[min(100svh,760px)] w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#ECF0F7_0%,#F6F8FC_42%,#FFFFFF_78%,#FAFBFD_100%)] pt-[84px] text-[#0A1326]"
    >
      {/* Abstract curved blue arc lines + soft ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      >
        <div className="absolute -bottom-[22%] -left-[12%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(165,191,240,0.22)_0%,rgba(165,191,240,0.06)_52%,transparent_72%)] blur-2xl" />

        <svg
          viewBox="0 0 1470 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Left curved outline arc */}
          <circle
            cx="-40"
            cy="560"
            r="380"
            stroke="#C8D6EE"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          {/* Right curved outline arc */}
          <circle
            cx="1510"
            cy="80"
            r="360"
            stroke="#C8D6EE"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Centered Hero Copy & CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1101px] flex-col items-center px-6 py-20 text-center sm:px-10 sm:py-24 lg:py-[112px]">
        <h1
          id="investors-hero-heading"
          className="font-syne text-[clamp(2.3rem,5.4vw,4.85rem)] leading-[1.03] tracking-[-0.04em] text-[#060F24]"
        >
          <span className="block font-semibold">Building the Future of</span>
          <span className="mt-1 block font-normal">Intelligent Safety.</span>
        </h1>

        <p className="mt-6 max-w-[600px] font-sans text-[15px] leading-[1.68] text-[#5E6A7E] sm:mt-7 sm:text-[17px]">
          Backed by people who share our conviction that safety infrastructure
          should be smarter, faster, and built for the world ahead.
        </p>

        <div className="mt-10 sm:mt-11">
          <InvestorCTA href="#investor-introduction" label="Meet our investors" />
        </div>
      </div>
    </section>
  );
}

