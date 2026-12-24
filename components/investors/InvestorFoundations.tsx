import { InvestorPrincipleCard } from "./InvestorPrincipleCard";

const PRINCIPLES = [
  {
    index: "01",
    title: "Innovation",
    description:
      "We invest in ambitious ideas that move safety from reactive response to intelligent prevention.",
  },
  {
    index: "02",
    title: "Trust",
    description:
      "Built into every decision, every partnership, and every system protecting the people who rely on us.",
  },
  {
    index: "03",
    title: "Impact",
    description:
      "Technology measured not only by what it can do, but by the confidence and protection it creates.",
  },
];

export function InvestorFoundations() {
  return (
    <section
      aria-labelledby="investor-foundations-heading"
      className="relative w-full bg-[#EEF2F8] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12"
    >
      <div className="mx-auto flex w-full max-w-[1053px] flex-col justify-between rounded-[26px] border border-[#E3E8F0] bg-white px-6 py-14 shadow-[0_12px_40px_rgba(15,23,42,0.03)] sm:rounded-[32px] sm:px-12 sm:py-16 lg:min-h-[619px] lg:px-[72px] lg:pb-[76px] lg:pt-[96px]">
        <h2
          id="investor-foundations-heading"
          className="text-center font-syne text-[clamp(2.1rem,4.5vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#060F24]"
        >
          <span className="block">Foundations for the</span>
          <span className="block">Long Term.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[72px]">
          {PRINCIPLES.map((principle) => (
            <InvestorPrincipleCard
              key={principle.index}
              index={principle.index}
              title={principle.title}
              description={principle.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

