import { InvestorPortrait } from "./InvestorPortrait";

function DottedTrianglePattern() {
  // Triangular dot grid anchored cleanly to the right edge of the panel
  const rows = 11;
  const dots: { x: number; y: number }[] = [];
  for (let r = 0; r < rows; r++) {
    const cols = Math.min(r + 1, 6 - Math.floor(Math.abs(r - 5) * 0.9));
    for (let c = 0; c < Math.max(1, cols); c++) {
      dots.push({
        x: 152 - c * 28 - (r % 2 === 1 ? 14 : 0),
        y: 16 + r * 28,
      });
    }
  }

  return (
    <svg
      width="170"
      height="330"
      viewBox="0 0 170 330"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-[29%] z-0 hidden select-none opacity-85 lg:block"
    >
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r="3.8"
          fill="#CBD5E4"
          fillOpacity="0.65"
        />
      ))}
    </svg>
  );
}

function LeftCurvedArrow() {
  return (
    <svg
      width="206"
      height="190"
      viewBox="0 0 206 190"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none"
    >
      <path
        d="M28 6C-10 72 8 158 96 154C138 152 142 106 108 106C82 106 80 148 126 164C150 172 174 170 192 164"
        stroke="#0A1326"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path
        d="M184 156L198 162L187 174"
        fill="#0A1326"
      />
    </svg>
  );
}

function RightCurvedArrow() {
  return (
    <svg
      width="138"
      height="92"
      viewBox="0 0 138 92"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none"
    >
      <path
        d="M6 52C26 6 94 -6 106 38C114 66 78 76 74 52C70 28 118 28 126 78"
        stroke="#0A1326"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeDasharray="5 5"
      />
      <path
        d="M119 72L127 84L133 70"
        fill="#0A1326"
      />
    </svg>
  );
}

function RussiaFlagBadge() {
  return (
    <svg
      width="18"
      height="13"
      viewBox="0 0 18 13"
      fill="none"
      aria-hidden="true"
      className="inline-block shrink-0 rounded-[2px] border border-black/10 align-middle"
    >
      <rect width="18" height="4.33" fill="#FFFFFF" />
      <rect y="4.33" width="18" height="4.34" fill="#0039A6" />
      <rect y="8.67" width="18" height="4.33" fill="#D52B1E" />
    </svg>
  );
}

export function InvestorIntroduction() {
  return (
    <section
      id="investor-introduction"
      aria-labelledby="investor-intro-heading"
      className="relative w-full scroll-mt-[84px] bg-[linear-gradient(180deg,#F5F7FB_0%,#EEF2F8_100%)] px-4 pb-16 pt-4 sm:px-6 sm:pb-24 lg:px-10 lg:pb-28"
    >
      <div className="relative mx-auto w-full max-w-[1053px] overflow-hidden rounded-[26px] border border-[#E3E8F0] bg-white px-6 pt-12 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:rounded-[32px] sm:px-12 sm:pt-16 lg:min-h-[700px] lg:px-[76px] lg:pt-[76px]">
        {/* Decorative right dotted triangle pattern */}
        <DottedTrianglePattern />

        {/* Upper header row: Left heading + Right narrow paragraph */}
        <div className="relative z-20 flex flex-col justify-between gap-6 lg:flex-row lg:items-start lg:gap-12">
          <h2
            id="investor-intro-heading"
            className="font-syne text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.04em] text-[#060F24]"
          >
            <span className="block">Partners in a safer,</span>
            <span className="block">smarter future.</span>
          </h2>

          <p className="max-w-[265px] font-sans text-[14px] leading-[1.68] text-[#5E6A7E] lg:mt-2 lg:text-[14.5px]">
            Our investors bring more than capital. They bring perspective,
            patience, and a shared belief in the infrastructure we are building.
          </p>
        </div>

        {/* Lower composition: Quote + Curved Arrow + Portrait + Identity */}
        <div className="relative z-10 mt-12 grid grid-cols-1 items-end gap-8 lg:mt-6 lg:min-h-[468px] lg:grid-cols-[240px_1fr_240px] lg:gap-0">
          {/* Left quote block & dashed arrow */}
          <div className="relative flex flex-col items-start lg:pb-12">
            <span
              aria-hidden="true"
              className="block font-serif text-[68px] leading-[0.55] text-[#060F24] select-none"
            >
              “
            </span>
            <blockquote className="relative mt-2 max-w-[232px] font-sans text-[14px] leading-[1.6] text-[#1E293B]">
              KavachX is building the kind of intelligent, dependable safety
              layer that the next generation of organization will consider
              essential.
            </blockquote>
            <span
              aria-hidden="true"
              className="mt-1 self-end pr-4 font-serif text-[56px] leading-[0.45] text-[#060F24] select-none"
            >
              ”
            </span>

            <div className="mt-3 hidden lg:block lg:translate-x-[10px]">
              <LeftCurvedArrow />
            </div>
          </div>

          {/* Center portrait anchor — flush to bottom edge of white card */}
          <div className="relative z-10 flex items-end justify-center self-end">
            <InvestorPortrait />
          </div>

          {/* Right arrow + investor identity */}
          <div className="relative z-20 flex flex-col items-center pb-10 text-center lg:items-start lg:pb-[48px] lg:pl-4 lg:text-left">
            <div className="mb-3 hidden lg:-ml-16 lg:block">
              <RightCurvedArrow />
            </div>

            <p className="font-syne text-[18px] font-bold tracking-[-0.02em] text-[#060F24]">
              Anna Rogosokoviya
            </p>
            <p className="mt-1 flex items-center gap-2 font-sans text-[13.5px] text-[#5E6A7E]">
              <span>Co-Founder &amp; Investor, Russia</span>
              <RussiaFlagBadge />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

