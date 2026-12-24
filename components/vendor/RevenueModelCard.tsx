import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevenueModelCardProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  badge: ReactNode;
  backgroundDecoration?: ReactNode;
  variant: "light" | "dark";
}

export function RevenueModelCard({
  title,
  subtitle,
  icon,
  badge,
  backgroundDecoration,
  variant,
}: RevenueModelCardProps) {
  const isDark = variant === "dark";

  return (
    <article
      className={cn(
        "relative flex min-h-[214px] w-full flex-col justify-between overflow-hidden rounded-[24px] p-7 sm:min-h-[224px] sm:p-8",
        isDark
          ? "bg-[linear-gradient(145deg,#0C1A33_0%,#061124_62%,#040B1A_100%)] text-white shadow-[0_22px_54px_rgba(2,12,31,0.18)]"
          : "border border-[#E6EAF0] bg-white text-[#0A1326] shadow-[0_18px_48px_rgba(15,23,42,0.06)]"
      )}
    >
      {backgroundDecoration}

      {/* Top row: icon container + right badge */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
            isDark
              ? "border border-white/10 bg-white/[0.08] text-white"
              : "border border-[#E6EAF0] bg-[#F5F7FA] text-[#0A1326]"
          )}
        >
          {icon}
        </div>
        {badge}
      </div>

      {/* Bottom text stack */}
      <div className="relative z-10 mt-10">
        <h2
          className={cn(
            "font-syne text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[28px]",
            isDark ? "text-white" : "text-[#0A1326]"
          )}
        >
          {title}
        </h2>
        <p
          className={cn(
            "mt-1.5 font-sans text-[14px] leading-[1.45]",
            isDark ? "text-[#8FA0BA]" : "text-[#64748B]"
          )}
        >
          {subtitle}
        </p>
      </div>
    </article>
  );
}

