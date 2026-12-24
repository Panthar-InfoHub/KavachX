import Link from "next/link";
import { KairosHardwareVisual } from "./KairosHardwareVisual";
import {
  DesktopHardwareFeatureCallouts,
  HardwareFeatureCallouts,
} from "./HardwareFeatureCallouts";

export function KairosExperience() {
  return (
    <section
      aria-labelledby="kairos-heading"
      className="relative isolate w-full overflow-hidden bg-[#020C1F] font-sans text-white"
    >
      {/* Top band (matches SVG y=0..343) */}
      <div className="relative z-10 mx-auto flex max-w-[1470px] flex-col items-center px-6 pb-16 pt-20 text-center sm:px-10 lg:pb-[66px] lg:pt-[84px]">
        <h2
          id="kairos-heading"
          className="font-sans text-[clamp(3rem,5.2vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white"
        >
          Kairos
        </h2>

        <p className="mt-5 max-w-[540px] font-sans text-[15px] leading-[1.6] text-[#80818F] sm:text-[16px]">
          Kairos is an AI edge box that works with your existing cameras.
          <br className="hidden sm:inline" /> It detects fire and intrusion on
          the device and alerts you in 3–5 seconds,
          <br className="hidden sm:inline" /> while your video stays on your
          premises
        </p>

        <Link
          href="/kairos"
          className="group mt-9 inline-flex h-[62px] min-w-[214px] items-center justify-between gap-6 rounded-full border border-[#DCE3E7] bg-white pl-7 pr-1.5 font-sans text-[15px] font-semibold tracking-[-0.01em] text-[#172534] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#020C1F] sm:h-[66px] sm:min-w-[217px]"
        >
          <span>Explore Kairos</span>
          <span className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#11182A] text-white transition-transform duration-200 group-hover:scale-[1.04]">
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3.5 11.5L11.5 3.5M11.5 10V3.5H5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
      </div>

      {/* Lower Intelligence. Elevated. band (matches SVG y=343..1083) */}
      <div className="relative isolate overflow-hidden bg-[#020C1F]">
        <div className="relative z-10 mx-auto flex max-w-[1470px] flex-col items-center px-6 pt-12 text-center sm:px-10 lg:pt-[48px]">
          <h3 className="font-sans text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[1.02] tracking-[-0.04em]">
            <span className="bg-[linear-gradient(180deg,#E2E4EA_0%,#FFFFFF_18%,#C8CBD4_38%,#8E929E_62%,#4B4E5C_86%,#2E313E_100%)] bg-clip-text font-light text-transparent">
              Intelligence.
            </span>{" "}
            <span className="bg-[linear-gradient(180deg,#EAECEF_0%,#FFFFFF_16%,#F0F2F6_32%,#B8BCC8_50%,#858996_70%,#484C5A_90%,#323644_100%)] bg-clip-text font-bold text-transparent">
              Elevated.
            </span>
          </h3>

          <p className="mt-4 max-w-[500px] font-sans text-[14.5px] leading-[1.55] text-[#9696A5]/85 sm:text-[15.5px]">
            Premium technology for preventative, proactive security.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex h-[42px] items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] px-7 font-sans text-[13.5px] font-medium text-[#DCDCE6]/90 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            Request Demo
          </Link>

          {/* Hardware + 6 architectural callout cards stage (SVG x=236..1236, w=1000) */}
          <div className="relative mx-auto mt-10 flex min-h-[340px] w-full max-w-[1000px] flex-col items-center justify-center pb-14 sm:mt-12 lg:mt-8 lg:min-h-[390px] lg:pb-16">
            <DesktopHardwareFeatureCallouts />
            <KairosHardwareVisual />
            <HardwareFeatureCallouts />
          </div>
        </div>

        {/* Bottom hairline strip matching reference: PRECISION. • PRIVACY. • PREVENTION. */}
        <div className="relative z-10 flex min-h-[54px] items-center justify-center border-t border-white/[0.06] px-6 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#4A5565] sm:gap-x-8">
            <span>Precision.</span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[#364153]"
            />
            <span>Privacy.</span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[#364153]"
            />
            <span>Prevention.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
