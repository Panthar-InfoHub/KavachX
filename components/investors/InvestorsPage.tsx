import { InvestorHero } from "./InvestorHero";
import { InvestorIntroduction } from "./InvestorIntroduction";
import { InvestorFoundations } from "./InvestorFoundations";
import { InvestorFutureStatement } from "./InvestorFutureStatement";
import { InvestorContactCTA } from "./InvestorContactCTA";

export function InvestorsPage() {
  return (
    <div className="w-full bg-[#EEF2F8] text-[#060F24]">
      <InvestorHero />
      <InvestorIntroduction />
      <InvestorFoundations />
      <InvestorFutureStatement />
      <InvestorContactCTA />
    </div>
  );
}
