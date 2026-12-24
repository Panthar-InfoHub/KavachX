interface CalloutItem {
  index: string;
  label: string;
  topPct: number;
  lineYOffsetPct: number;
  side: "left" | "right";
}

const LEFT_CALLOUTS: CalloutItem[] = [
  {
    index: "01",
    label: "AI-Powered Security Insights",
    topPct: 8,
    lineYOffsetPct: 14,
    side: "left",
  },
  {
    index: "03",
    label: "Real-Time Analytics",
    topPct: 42.5,
    lineYOffsetPct: 30,
    side: "left",
  },
  {
    index: "05",
    label: "Scalable Architecture",
    topPct: 77,
    lineYOffsetPct: 92,
    side: "left",
  },
];

const RIGHT_CALLOUTS: CalloutItem[] = [
  {
    index: "02",
    label: "Enterprise-Grade Security",
    topPct: 8,
    lineYOffsetPct: 14,
    side: "right",
  },
  {
    index: "04",
    label: "Seamless Integration",
    topPct: 42.5,
    lineYOffsetPct: 30,
    side: "right",
  },
  {
    index: "06",
    label: "Privacy by Design",
    topPct: 77,
    lineYOffsetPct: 92,
    side: "right",
  },
];

function PlusMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="7"
      height="7"
      viewBox="0 0 7 7"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0.5 3.5H6.5M3.5 0.5V6.5"
        stroke="#4A5565"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalloutCard({ item }: { item: CalloutItem }) {
  const isLeft = item.side === "left";

  return (
    <div
      style={{ top: `${item.topPct}%` }}
      className={`pointer-events-none absolute hidden lg:flex lg:items-center ${
        isLeft ? "left-0" : "right-0 flex-row-reverse"
      }`}
    >
      {/* Card + top meta header */}
      <div className="relative">
        <div
          className={`mb-1.5 flex items-center gap-2 font-mono text-[9px] tracking-[0.06em] text-[#6A7282] ${
            isLeft ? "justify-start" : "justify-end"
          }`}
        >
          {!isLeft && <PlusMark />}
          <span>[{item.index}]</span>
          {isLeft && <PlusMark />}
        </div>

        <div className="relative border border-white/10 bg-black/40 px-3.5 py-2.5 backdrop-blur-[8px]">
          <span
            aria-hidden="true"
            className={`absolute h-[4px] w-[4px] bg-white/20 ${
              isLeft ? "left-0 top-0" : "right-0 top-0"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute h-[4px] w-[4px] bg-white/20 ${
              isLeft ? "bottom-0 right-0" : "bottom-0 left-0"
            }`}
          />
          <p className="max-w-[108px] font-sans text-[11px] font-medium leading-[1.35] text-[#D1D5DC]">
            {item.label}
          </p>
        </div>
      </div>

      {/* Horizontal fading connector line toward hardware */}
      <div
        className={`relative flex items-center ${isLeft ? "ml-2" : "mr-2"}`}
        style={{ marginTop: "18px" }}
      >
        {isLeft ? (
          <>
            <span className="block h-px w-[clamp(36px,6vw,92px)] bg-gradient-to-r from-white/20 to-white/5" />
            <PlusMark className="-ml-1 shrink-0" />
          </>
        ) : (
          <>
            <PlusMark className="-mr-1 shrink-0" />
            <span className="block h-px w-[clamp(36px,6vw,92px)] bg-gradient-to-l from-white/20 to-white/5" />
          </>
        )}
      </div>
    </div>
  );
}

export function DesktopHardwareFeatureCallouts() {
  return (
    <>
      {LEFT_CALLOUTS.map((item) => (
        <CalloutCard key={item.index} item={item} />
      ))}
      {RIGHT_CALLOUTS.map((item) => (
        <CalloutCard key={item.index} item={item} />
      ))}
    </>
  );
}

export function HardwareFeatureCallouts() {
  return (
    <div className="mx-auto mt-10 grid w-full max-w-[680px] grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
      {[...LEFT_CALLOUTS, ...RIGHT_CALLOUTS].map((item) => (
        <div
          key={item.index}
          className="relative flex items-center justify-between border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-[8px]"
        >
          <span className="font-sans text-[12px] font-medium text-[#D1D5DC]">
            {item.label}
          </span>
          <span className="font-mono text-[9px] text-[#6A7282]">
            [{item.index}]
          </span>
        </div>
      ))}
    </div>
  );
}
