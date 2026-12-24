import Image from "next/image";

export function PremiumHero() {
  return (
    <section
      aria-labelledby="homepage-hero-heading"
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F0F2F5] font-syne text-[#11182A]"
    >
      {/* Layer 1: Original App.svg background & untouched blue particle X (1470x836 reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <Image
          src="/App.svg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Layer 2: White translucent frosted-glass overlay matching Frosted Glass (1).svg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] select-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.30) 0%, rgba(230, 232, 236, 0.24) 25%, rgba(194, 199, 207, 0.28) 68%, rgba(219, 223, 230, 0.36) 100%)",
          backdropFilter: "blur(7px)",
          WebkitBackdropFilter: "blur(7px)",
          boxShadow:
            "0 11px 24px -3px rgba(61, 66, 77, 0.17), inset 0 4px 22px 0 rgba(240, 252, 255, 0.28)",
        }}
      />

      {/* Layer 3: Sharp, fully opaque dark-navy headline strictly above the frosted glass */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1470px] flex-col items-center justify-center px-6 pt-[91px] pb-[60px] text-center sm:px-10">
        <h1
          id="homepage-hero-heading"
          className="font-syne text-[clamp(2rem,4.6vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0E172B]"
        >
          <span className="block sm:whitespace-nowrap">
            Building a Smarter, Safer World
          </span>
          <span className="mt-1 block sm:whitespace-nowrap">
            Through KavachX
          </span>
        </h1>
      </div>
    </section>
  );
}
