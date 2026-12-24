export function InvestorFutureStatement() {
  return (
    <section
      aria-labelledby="investor-future-heading"
      className="relative isolate flex w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#EDF1F7_0%,#F6F8FC_48%,#FFFFFF_100%)] px-6 py-24 sm:py-32 lg:min-h-[726px] lg:py-0"
    >
      {/* Concentric thin blue circular artwork + 3 orbit dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto flex w-full max-w-[1101px] items-center justify-center lg:min-h-[726px]"
      >
        <svg
          viewBox="0 0 1101 726"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 h-full w-full scale-[1.15] sm:scale-100"
        >
          {/* Outer ring */}
          <circle
            cx="550.5"
            cy="363"
            r="340"
            stroke="#DCE4F2"
            strokeWidth="1.2"
          />
          {/* Middle ring */}
          <circle
            cx="550.5"
            cy="363"
            r="238"
            stroke="#DCE4F2"
            strokeWidth="1.2"
          />
          {/* Inner filled soft cool-blue circle */}
          <circle
            cx="550.5"
            cy="363"
            r="128"
            fill="#F3F6FB"
            stroke="#DCE4F2"
            strokeWidth="1.2"
          />

          {/* Orbit dot 1 — upper left */}
          <g transform="translate(396 86)">
            <rect width="20" height="20" rx="5" fill="#EFF3FA" />
            <circle cx="10" cy="10" r="3.4" fill="#0B1326" />
          </g>

          {/* Orbit dot 2 — right edge */}
          <g transform="translate(880 353)">
            <rect width="20" height="20" rx="5" fill="#EFF3FA" />
            <circle cx="10" cy="10" r="3.4" fill="#0B1326" />
          </g>

          {/* Orbit dot 3 — lower left */}
          <g transform="translate(310 612)">
            <rect width="20" height="20" rx="5" fill="#EFF3FA" />
            <circle cx="10" cy="10" r="3.4" fill="#0B1326" />
          </g>
        </svg>

        {/* Centered Headline & Supporting Paragraph */}
        <div className="relative z-10 flex max-w-[780px] flex-col items-center px-2 text-center">
          <h2
            id="investor-future-heading"
            className="font-syne text-[clamp(2.25rem,5.2vw,4.65rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#060F24]"
          >
            <span className="block">The Future of Safety</span>
            <span className="mt-1 block">Is Intelligent.</span>
          </h2>

          <p className="mt-6 max-w-[500px] font-sans text-[14.5px] leading-[1.68] text-[#5E6A7E] sm:mt-7 sm:text-[15.5px]">
            We are building for a future where safety systems see sooner,
            understand faster, and act before risk becomes reality.
          </p>
        </div>
      </div>
    </section>
  );
}

