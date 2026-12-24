import { cn } from "@/lib/utils";

export type FeatureTagVariant = "purple" | "green" | "amber";
export type FeatureTagPointer = "top-right" | "bottom-left" | "top-left";

interface ProductFeatureTagProps {
  label: string;
  variant: FeatureTagVariant;
  pointer: FeatureTagPointer;
  className?: string;
}

const VARIANT_STYLES: Record<
  FeatureTagVariant,
  { pill: string; pointerFill: string; pointerShadow: string }
> = {
  purple: {
    pill: "bg-[linear-gradient(180deg,#F1EBFF_0%,#D6C5FA_100%)] text-[#4B327E] shadow-[0_5px_10px_rgba(90,70,132,0.20),0_2px_3.5px_rgba(90,70,132,0.10)]",
    pointerFill: "#C3A8F2",
    pointerShadow: "drop-shadow(0 2.6px 2.6px rgba(90,70,132,0.22))",
  },
  green: {
    pill: "bg-[linear-gradient(180deg,#F0FBDE_0%,#CCEAAC_100%)] text-[#365822] shadow-[0_5px_10px_rgba(80,106,54,0.20),0_2px_3.5px_rgba(80,106,54,0.10)]",
    pointerFill: "#AFD389",
    pointerShadow: "drop-shadow(0 2.6px 2.6px rgba(80,106,54,0.22))",
  },
  amber: {
    pill: "bg-[linear-gradient(180deg,#FFF3DB_0%,#F5D7A4_100%)] text-[#684514] shadow-[0_5px_10px_rgba(110,78,28,0.20),0_2px_3.5px_rgba(110,78,28,0.10)]",
    pointerFill: "#E9BC77",
    pointerShadow: "drop-shadow(0 2.6px 2.6px rgba(110,78,28,0.22))",
  },
};

function CursorPointer({
  direction,
  fill,
  filter,
}: {
  direction: FeatureTagPointer;
  fill: string;
  filter: string;
}) {
  if (direction === "top-right") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 17 17"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-[13px] -top-[12px] h-[14px] w-[14px] sm:h-[17px] sm:w-[17px]"
        style={{ filter }}
      >
        <path
          d="M1 8.4L16 1L10.2 16.2L6.8 10.6L1 8.4Z"
          fill={fill}
          stroke="white"
          strokeWidth="1.29"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === "bottom-left") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 17 17"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[14px] -left-[12px] h-[14px] w-[14px] sm:h-[17px] sm:w-[17px]"
        style={{ filter }}
      >
        <path
          d="M1 16L6 0.6L10.1 6.3L16.5 9.6L1 16Z"
          fill={fill}
          stroke="white"
          strokeWidth="1.29"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -left-[13px] -top-[12px] h-[14px] w-[14px] sm:h-[17px] sm:w-[17px]"
      style={{ filter }}
    >
      <path
        d="M1 1L16.5 6.8L9.9 10.1L6.6 16.5L1 1Z"
        fill={fill}
        stroke="white"
        strokeWidth="1.29"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductFeatureTag({
  label,
  variant,
  pointer,
  className,
}: ProductFeatureTagProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <div className={cn("pointer-events-none absolute z-30 select-none", className)}>
      <div className="relative inline-flex items-center">
        <span
          className={cn(
            "block whitespace-nowrap rounded-[7.7px] border-[1.29px] border-white/95 px-2 py-[3px] font-sans text-[9px] font-medium leading-tight tracking-[-0.01em] sm:px-[11px] sm:py-[5px] sm:text-[11px]",
            styles.pill
          )}
        >
          {label}
        </span>
        <CursorPointer
          direction={pointer}
          fill={styles.pointerFill}
          filter={styles.pointerShadow}
        />
      </div>
    </div>
  );
}

