import Link from "next/link";
import { cn } from "@/lib/utils";

interface ProductArrowButtonProps {
  href: string;
  label: string;
  className?: string;
}

export function ProductArrowButton({
  href,
  label,
  className,
}: ProductArrowButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-[53px] min-w-[185px] items-center justify-between gap-[18px] rounded-full border border-white/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.58)_0%,rgba(230,232,236,0.34)_25%,rgba(194,199,207,0.28)_68%,rgba(219,223,230,0.36)_100%)] pl-[25px] pr-[6px] font-sans text-[15px] font-semibold tracking-[-0.01em] text-[#172534] shadow-[0_8px_20px_-4px_rgba(61,66,77,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11182A]/30 focus-visible:ring-offset-2",
        className
      )}
    >
      <span className="whitespace-nowrap">{label}</span>
      <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#11182A] text-white transition-transform duration-200 group-hover:scale-[1.04]">
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3.45 10.55L10.55 3.45M10.55 9.2V3.45H4.8"
            stroke="currentColor"
            strokeWidth="1.53"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}

