import React from "react";

/**
 * Storefront introduction header for the official KavachX Store.
 * Rendered as a Server Component to keep initial paint immediate and lightweight.
 */
export function StoreHero() {
  return (
    <section
      aria-labelledby="store-hero-heading"
      className="relative max-w-4xl mx-auto text-center flex flex-col items-center pb-12 sm:pb-14 md:pb-16"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 inset-x-0 h-80 bg-[linear-gradient(to_right,#00000007_1px,transparent_1px),linear-gradient(to_bottom,#00000007_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <span className="relative inline-flex items-center rounded-full border border-black/10 bg-[#f4f5f7] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-700 mb-6">
        OFFICIAL KAVACHX STORE
      </span>

      <h1
        id="store-hero-heading"
        className="relative text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-slate-950 font-syne leading-tight mb-5 max-w-2xl text-balance"
      >
        Technology for a safer tomorrow.
      </h1>

      <p className="relative max-w-2xl text-base sm:text-lg md:text-xl text-slate-600 font-light leading-relaxed text-balance">
        Explore the upcoming KavachX device collection. Discover intelligent
        safety and security technology designed to protect what matters most.
      </p>
    </section>
  );
}

