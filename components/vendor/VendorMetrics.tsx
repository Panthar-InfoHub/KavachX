interface MetricItem {
  value: string;
  label: string;
}

const METRICS: MetricItem[] = [
  { value: "20%", label: "Upfront Margin" },
  { value: "Recurring", label: "Monthly Revenue" },
];

export function VendorMetrics() {
  return (
    <div className="mt-10 border-t border-[#E6EAF0] pt-7 sm:mt-11 sm:pt-8">
      <div className="grid grid-cols-2 gap-6 sm:gap-10">
        {METRICS.map((metric) => (
          <div key={metric.label} className="flex flex-col">
            <span className="font-syne text-[26px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0A1326] sm:text-[32px]">
              {metric.value}
            </span>
            <span className="mt-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#64748B] sm:text-[11px]">
              {metric.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

