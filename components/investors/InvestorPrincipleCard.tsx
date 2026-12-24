interface InvestorPrincipleCardProps {
  index: string;
  title: string;
  description: string;
}

export function InvestorPrincipleCard({
  index,
  title,
  description,
}: InvestorPrincipleCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[22px] border border-[#E3E8F0] bg-[#F7F9FC] p-7 sm:p-8 lg:min-h-[234px]">
      <span className="font-sans text-[11px] font-semibold tracking-[0.06em] text-[#060F24]">
        {index}
      </span>
      <h3 className="mt-8 font-syne text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-[#060F24] sm:mt-10 sm:text-[28px]">
        {title}
      </h3>
      <p className="mt-4 font-sans text-[14px] leading-[1.65] text-[#5E6A7E]">
        {description}
      </p>
    </article>
  );
}

