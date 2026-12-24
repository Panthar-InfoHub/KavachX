import { KairosShowcase } from "./KairosShowcase";
import { SurakshaShowcase } from "./SurakshaShowcase";
import { ProductArrowButton } from "./ProductArrowButton";

export function ProductEcosystem() {
  return (
    <section
      aria-labelledby="ecosystem-heading"
      className="w-full bg-white px-0 py-0 font-sans text-[#101215]"
    >
      <div className="mx-auto w-full max-w-[1422px] rounded-[24px] border border-[#E5E8EE] bg-[#FAFBFD] px-5 pb-12 pt-14 sm:rounded-[34px] sm:px-10 sm:pb-14 sm:pt-20 lg:px-[86px] lg:pb-[52px] lg:pt-[112px]">
        {/* Heading & Supporting Paragraph */}
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            id="ecosystem-heading"
            className="font-sans text-[clamp(2.25rem,5.3vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#101215]"
          >
            <span className="block">Two products. One</span>
            <span className="block">safety ecosystem.</span>
          </h2>

          <p className="max-w-[390px] font-sans text-[15px] leading-[1.6] text-[#475569] sm:text-[16px] lg:mb-[12px] lg:mr-[28px]">
            Personal protection when you&apos;re on the move.{" "}
            <br className="hidden sm:inline" />
            Intelligent monitoring when you&apos;re away.
          </p>
        </header>

        {/* Two Product Cards (KAIROS left, Suraksha Kavach right) */}
        <div className="mt-12 grid grid-cols-1 gap-14 lg:mt-[72px] lg:grid-cols-2 lg:gap-[48px]">
          {/* KAIROS */}
          <article className="flex flex-col items-center text-center">
            <KairosShowcase />

            <h3 className="mt-7 font-sans text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-[#101A2C] sm:mt-[30px] sm:text-[36px]">
              KAIROS
            </h3>

            <p className="mt-2.5 max-w-[460px] font-sans text-[14.5px] leading-[1.58] text-[#43546C] sm:mt-[12px] sm:min-h-[48px] sm:text-[15.5px]">
              AI-powered edge intelligence that transforms your existing cameras
              into an always-aware safety and monitoring system.
            </p>

            <div className="mt-6 sm:mt-[24px]">
              <ProductArrowButton href="/kairos" label="View KAIROS" />
            </div>
          </article>

          {/* Suraksha Kavach */}
          <article className="flex flex-col items-center text-center">
            <SurakshaShowcase />

            <h3 className="mt-7 font-sans text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-[#101A2C] sm:mt-[30px] sm:text-[36px]">
              Suraksha Kavach
            </h3>

            <p className="mt-2.5 max-w-[490px] font-sans text-[14.5px] leading-[1.58] text-[#43546C] sm:mt-[12px] sm:min-h-[48px] sm:text-[15.5px]">
              A personal safety app designed for India, with instant SOS, crash
              detection, real-time location sharing, and offline voice commands.
            </p>

            <div className="mt-6 sm:mt-[24px]">
              <ProductArrowButton
                href="/suraksha-kavach"
                label="Explore Kavach"
                className="min-w-[204px]"
              />
            </div>
          </article>
        </div>

        {/* Bottom Footer Strip */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-[#E5E8EE] pt-6 sm:mt-[54px] sm:flex-row sm:items-center sm:pt-[22px]">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#112952]">
            KAVACHX ECOSYSTEM
          </span>
          <span className="font-sans text-[13px] text-[#475569]">
            Designed in India • Built for real-world safety.
          </span>
        </footer>
      </div>
    </section>
  );
}
