import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ProductShowcaseProps {
  category: string;
  number: string;
  fadeTone: "white" | "ice";
  children: ReactNode;
  className?: string;
}

export function ProductShowcase({
  category,
  number,
  fadeTone,
  children,
  className,
}: ProductShowcaseProps) {
  return (
    <div
      className={cn(
        "relative aspect-[601/335] w-full overflow-hidden rounded-[22px] bg-[linear-gradient(90deg,#F3F4F8_0%,#EAEDF4_26%,#DEE2ED_55%,#E9ECF3_80%,#F3F4F8_100%)]",
        className
      )}
    >
      {/* Top category label & number */}
      <div className="pointer-events-none absolute inset-x-[4.1%] top-[6.6%] z-20 flex items-center justify-between font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-[#112952] sm:text-[10.5px]">
        <span>{category}</span>
        <span className="tracking-[0.04em]">{number}</span>
      </div>

      {/* Subtle glass browser window frame behind product */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[15.64%] top-[14.03%] z-0 h-[82.69%] w-[74.54%] rounded-[20px] border border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(234,244,255,0.12)_58%,rgba(216,233,253,0)_100%)] shadow-[0_8px_24px_rgba(14,52,149,0.10)] sm:rounded-[24px]"
      >
        <div className="flex items-center gap-[5px] border-b border-white/40 px-[3.9%] py-[2.8%]">
          <span className="h-[5px] w-[5px] rounded-full bg-white/95" />
          <span className="h-[5px] w-[5px] rounded-full bg-white/95" />
          <span className="h-[5px] w-[5px] rounded-full bg-white/95" />
        </div>
      </div>

      {/* Soft bottom fade overlay */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 top-[38.8%] z-[5]",
          fadeTone === "white"
            ? "bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.10)_23%,rgba(255,255,255,0.78)_67%,#FFFFFF_100%)]"
            : "bg-[linear-gradient(180deg,rgba(245,248,254,0)_0%,rgba(245,248,254,0.10)_23%,rgba(245,248,254,0.78)_67%,#F5F8FE_100%)]"
        )}
      />

      {/* Product media & floating tags */}
      {children}
    </div>
  );
}

