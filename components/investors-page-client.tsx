"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Cpu, Globe, ShieldCheck } from "lucide-react";
import LenisDiv from "@/components/LenisDiv";
import { DarkGradientBg } from "@/components/ui/elegant-dark-pattern";
import {
  INVESTORS_DATA,
  SHARED_VISION_PILLARS,
  type InvestorProfile,
  type VisionPillar,
} from "@/lib/investors-data";
import { trackEvent } from "@/lib/analytics";

const PILLAR_ICONS: Record<string, typeof Cpu> = {
  innovation: Cpu,
  trust: ShieldCheck,
  impact: Globe,
};

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

function SectionEyebrow({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-300">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

function InvestorPortrait({ investor }: { investor: InvestorProfile }) {
  if (investor.portraitSrc) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#05051A]">
        <Image
          src={investor.portraitSrc}
          alt={investor.portraitAlt || `${investor.name} portrait`}
          fill
          sizes="(max-width: 768px) 100vw, 340px"
          className="object-cover"
        />
      </div>
    );
  }

  const initial = investor.name.trim().charAt(0).toUpperCase() || "K";

  return (
    <div
      aria-label={`${investor.name} profile emblem`}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-[#0a1026] via-[#05051A] to-[#03040c] flex flex-col items-center justify-center p-8"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Ambient teal glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />

      {/* Concentric rings */}
      <div
        aria-hidden="true"
        className="absolute h-56 w-56 rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="absolute h-40 w-40 rounded-full border border-cyan-400/20"
      />

      {/* Corner reticles */}
      <span aria-hidden="true" className="absolute top-5 left-5 h-3 w-3 border-t border-l border-cyan-400/40" />
      <span aria-hidden="true" className="absolute top-5 right-5 h-3 w-3 border-t border-r border-cyan-400/40" />
      <span aria-hidden="true" className="absolute bottom-5 left-5 h-3 w-3 border-b border-l border-cyan-400/40" />
      <span aria-hidden="true" className="absolute bottom-5 right-5 h-3 w-3 border-b border-r border-cyan-400/40" />

      {/* Monogram badge */}
      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/30 bg-[#05051A]/90 shadow-[0_0_40px_rgba(34,211,238,0.12)]">
        <span className="font-syne text-4xl font-semibold tracking-tight text-white">
          {initial}
        </span>
      </div>

      <div className="relative z-10 mt-6 flex flex-col items-center text-center">
        <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-cyan-300/80">
          {investor.designation}
        </span>
        <span className="mt-1 text-xs text-white/40">KavachX Partner</span>
      </div>
    </div>
  );
}

function InvestorProfileCard({ investor }: { investor: InvestorProfile }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: REVEAL_EASE }}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#080d24]/95 via-[#05051A] to-[#04060f] p-6 sm:p-8 lg:p-12 transition-colors duration-500 hover:border-cyan-400/35"
    >
      {/* Top subtle highlight line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Ambient corner aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/[0.08] blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
        <div className="mx-auto w-full max-w-[300px] md:col-span-5 lg:col-span-4 md:mx-0">
          <InvestorPortrait investor={investor} />
        </div>

        <div className="flex flex-col justify-center md:col-span-7 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 text-xs font-medium tracking-wide text-cyan-300">
              {investor.designation}
            </span>
            {investor.organization && (
              <span className="text-xs font-medium tracking-wide text-white/50">
                {investor.organization}
              </span>
            )}
          </div>

          <h3 className="mt-5 font-syne text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {investor.name}
          </h3>

          <div
            aria-hidden="true"
            className="mt-5 h-px w-16 bg-gradient-to-r from-cyan-400/70 to-transparent"
          />

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg font-light">
            {investor.introduction}
          </p>

          {investor.biography && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
              {investor.biography}
            </p>
          )}

          {investor.focusAreas && investor.focusAreas.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2.5">
              {investor.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/70"
                >
                  {area}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function PartnershipAbstractVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#080d24] via-[#05051A] to-[#03050e] p-6 sm:p-10 flex items-center justify-center"
    >
      {/* Subtle coordinate grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Soft cyan radial core */}
      <div className="absolute h-64 w-64 rounded-full bg-cyan-500/12 blur-3xl" />

      {/* Minimalist dual-orbit & vector nodes visual */}
      <svg
        viewBox="0 0 400 300"
        className="relative z-10 h-full w-full max-w-[380px]"
        fill="none"
      >
        <defs>
          <linearGradient id="kavachx-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0.55)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.08)" />
          </linearGradient>
        </defs>

        {/* Outer concentric arc */}
        <circle
          cx="200"
          cy="150"
          r="116"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Two interlocking rings representing Vision + Technology */}
        <motion.circle
          cx="172"
          cy="150"
          r="74"
          stroke="url(#kavachx-orbit-grad)"
          strokeWidth="1.25"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 40, repeat: Infinity, ease: "linear" }
          }
          style={{ transformOrigin: "172px 150px" }}
        />
        <motion.circle
          cx="228"
          cy="150"
          r="74"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.25"
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 48, repeat: Infinity, ease: "linear" }
          }
          style={{ transformOrigin: "228px 150px" }}
        />

        {/* Structural horizontal alignment axis */}
        <line
          x1="48"
          y1="150"
          x2="352"
          y2="150"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Intersection nodes */}
        <circle cx="98" cy="150" r="3.5" fill="rgba(255,255,255,0.5)" />
        <circle cx="302" cy="150" r="3.5" fill="rgba(255,255,255,0.5)" />
        <circle cx="200" cy="82" r="4" fill="#22d3ee" />
        <circle cx="200" cy="218" r="4" fill="rgba(255,255,255,0.75)" />

        {/* Central shield emblem */}
        <g transform="translate(200, 150)">
          <circle
            r="26"
            fill="#05051A"
            stroke="rgba(34, 211, 238, 0.45)"
            strokeWidth="1.25"
          />
          <path
            d="M0 -11 L9 -7 V0 C9 6.2 5.2 10.6 0 12.5 C-5.2 10.6 -9 6.2 -9 0 V-7 L0 -11 Z"
            stroke="#22d3ee"
            strokeWidth="1.4"
            strokeLinejoin="round"
            fill="rgba(34, 211, 238, 0.1)"
          />
        </g>
      </svg>

      {/* Bottom caption strip */}
      <div className="absolute inset-x-6 bottom-5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/40">
        <span>Technology</span>
        <span className="text-cyan-300/75">Shared Conviction</span>
        <span>Trust</span>
      </div>
    </div>
  );
}

function VisionPillarCard({
  pillar,
  index,
}: {
  pillar: VisionPillar;
  index: number;
}) {
  const Icon = PILLAR_ICONS[pillar.id] ?? ShieldCheck;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: REVEAL_EASE }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#090e24]/90 via-[#05051A] to-[#03050d] p-7 sm:p-9 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300 transition-colors duration-300 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.12]">
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/35">
            {pillar.eyebrow}
          </span>
        </div>

        <h3 className="mt-7 font-syne text-2xl font-semibold tracking-tight text-white">
          {pillar.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base font-light">
          {pillar.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function InvestorsPageClient() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <LenisDiv>
        <div className="relative min-h-screen overflow-x-clip bg-black font-sans text-white selection:bg-cyan-400 selection:text-black">
          <div className="noise-overlay" aria-hidden="true" />

          {/* ── SECTION 1: PREMIUM HERO SECTION ── */}
          <section className="relative overflow-hidden border-b border-white/[0.06] pt-28 pb-16 md:pt-36 md:pb-24">
            <DarkGradientBg className="pointer-events-none absolute inset-0 z-0 min-h-0 h-full w-full opacity-80" />

            {/* Fine architectural grid overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage:
                  "radial-gradient(ellipse at center, black 35%, transparent 80%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at center, black 35%, transparent 80%)",
              }}
            />

            {/* Restrained animated radial teal ambient light */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 10, repeat: Infinity, ease: "easeInOut" }
              }
              className="pointer-events-none absolute top-10 left-1/2 z-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14)_0%,rgba(5,5,26,0.35)_45%,transparent_72%)] blur-2xl"
            />

            <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: REVEAL_EASE }}
              >
                <SectionEyebrow label="OUR INVESTORS" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: REVEAL_EASE }}
                className="mt-7 font-syne text-4xl font-semibold tracking-tight text-white leading-[1.08] sm:text-5xl md:text-6xl"
              >
                Building the Future of Intelligent Safety.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: REVEAL_EASE }}
                className="mx-auto mt-5 max-w-2xl font-syne text-lg font-medium tracking-tight text-cyan-200/85 sm:text-xl"
              >
                Strong partnerships. Shared vision. A safer, smarter future.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: REVEAL_EASE }}
                className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg font-light"
              >
                KavachX is building intelligent safety infrastructure through
                AI-powered monitoring, real-time threat detection and
                privacy-first technology.
              </motion.p>
            </div>
          </section>

          {/* ── SECTION 2: MEET OUR INVESTOR ── */}
          <section className="relative py-20 md:py-28 px-6">
            <div className="mx-auto max-w-6xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: REVEAL_EASE }}
                className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
              >
                <div>
                  <SectionEyebrow label="MEET OUR INVESTOR" />
                  <h2 className="mt-5 font-syne text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                    Backed by Conviction
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-white/55 sm:text-base font-light">
                  Partnering with forward-looking backers who share our
                  commitment to dependable, real-time safety technology.
                </p>
              </motion.div>

              <div className="space-y-8">
                {INVESTORS_DATA.map((investor) => (
                  <InvestorProfileCard key={investor.id} investor={investor} />
                ))}
              </div>
            </div>
          </section>

          {/* ── SECTION 3: A PARTNERSHIP BUILT ON VISION ── */}
          <section className="relative border-y border-white/[0.06] bg-[#04050c] py-20 md:py-28 px-6">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: REVEAL_EASE }}
                className="lg:col-span-6"
              >
                <SectionEyebrow label="OUR PARTNERSHIP" />
                <h2 className="mt-6 font-syne text-3xl font-semibold tracking-tight text-white leading-tight sm:text-4xl md:text-5xl">
                  More Than Investment.{" "}
                  <span className="text-white/55">A Shared Vision.</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg font-light">
                  Building meaningful change requires more than technology. It
                  requires trust, conviction and a shared commitment to creating
                  a safer future.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/50 sm:text-base font-light">
                  At KavachX, alignment on long-term integrity matters as much
                  as engineering execution — ensuring every system we deploy
                  upholds privacy, reliability, and human safety.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, delay: 0.1, ease: REVEAL_EASE }}
                className="lg:col-span-6"
              >
                <PartnershipAbstractVisual />
              </motion.div>
            </div>
          </section>

          {/* ── SECTION 4: OUR SHARED VISION ── */}
          <section className="relative py-20 md:py-28 px-6">
            <div className="mx-auto max-w-6xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: REVEAL_EASE }}
                className="mx-auto max-w-2xl text-center"
              >
                <SectionEyebrow label="OUR SHARED VISION" />
                <h2 className="mt-5 font-syne text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                  Foundations for the Long Term
                </h2>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {SHARED_VISION_PILLARS.map((pillar, index) => (
                  <VisionPillarCard
                    key={pillar.id}
                    pillar={pillar}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ── SECTION 5: LOOKING AHEAD ── */}
          <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#05051A] py-24 md:py-32 px-6">
            {/* Subtle AI-inspired geometric horizon & grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(34,211,238,0.35) 1px, transparent 0)",
                backgroundSize: "32px 32px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.12)_0%,transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[780px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/[0.06]"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: REVEAL_EASE }}
              className="relative z-10 mx-auto max-w-4xl text-center"
            >
              <SectionEyebrow label="LOOKING AHEAD" />
              <h2 className="mt-6 font-syne text-3xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
                The Future of Safety Is Intelligent.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg font-light">
                With the right vision and strategic support, KavachX is
                committed to advancing the next generation of intelligent
                security infrastructure.
              </p>
            </motion.div>
          </section>

          {/* ── SECTION 6: CONTACT / INVESTOR ENQUIRIES ── */}
          <section className="relative py-16 md:py-24 px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: REVEAL_EASE }}
              className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0b0c14] px-6 py-16 text-center shadow-2xl md:px-12 md:py-20"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.12)_0%,rgba(255,255,255,0.03)_35%,transparent_70%)]"
              />

              <div className="relative z-10 mx-auto max-w-3xl">
                <SectionEyebrow label="INVESTOR ENQUIRIES" />

                <h2 className="mt-6 font-syne text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                  Interested in Being Part of Our Journey?
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg font-light">
                  Connect with KavachX to explore strategic partnerships and
                  opportunities.
                </p>

                <div className="mt-9 flex justify-center">
                  <Link
                    href="/contact"
                    onClick={() =>
                      trackEvent({
                        name: "cta_click",
                        params: {
                          cta_name: "investor_get_in_touch",
                          cta_location: "investors_closing_cta",
                          destination: "/contact",
                        },
                      })
                    }
                    className="group inline-flex h-14 w-full sm:w-auto items-center justify-between gap-4 rounded-full bg-white pl-8 pr-2 text-[15px] font-medium text-black transition-all hover:bg-gray-100 active:scale-[0.98]"
                  >
                    <span>Get in Touch</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white transition-transform group-hover:scale-[1.05]">
                      <ArrowRight className="h-4 w-4 -rotate-45 transition-transform group-hover:rotate-0" />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </LenisDiv>
    </MotionConfig>
  );
}

