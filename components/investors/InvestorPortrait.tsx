import Image from "next/image";

export function InvestorPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-[410px] sm:max-w-[460px] lg:max-w-[480px] lg:-mb-[22px]">
      <div className="relative aspect-[512/522] w-full overflow-hidden">
        <Image
          src="/images/investor/anna-rogosokoviya.webp"
          alt="Anna Rogosokoviya, Co-Founder & Investor at KavachX"
          fill
          unoptimized
          sizes="(max-width: 768px) 88vw, 480px"
          className="object-contain object-bottom select-none"
          priority
        />
      </div>
    </div>
  );
}

