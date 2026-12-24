"use client";

import type {
  KairosExplosionSnapshot,
  KairosExplosionVerification,
} from "@/lib/kairos/explosion-controller";

interface KairosExplosionDebugProps {
  visible: boolean;
  snapshot: KairosExplosionSnapshot;
  verification: KairosExplosionVerification | null;
  syncScrollToExplosion: boolean;
  onTogglePanel: () => void;
  onScrubProgress: (progress: number) => void;
  onExplode: () => void;
  onReassemble: () => void;
  onResetAssembly: () => void;
  onToggleSyncScroll: () => void;
}

const QUICK_STEPS: ReadonlyArray<{ label: string; progress: number }> = [
  { label: "0% Assembled", progress: 0.0 },
  { label: "15% Fasteners", progress: 0.15 },
  { label: "26% Top Cover", progress: 0.26 },
  { label: "42% Cooling", progress: 0.42 },
  { label: "58% PCB", progress: 0.58 },
  { label: "85% Bottom", progress: 0.85 },
  { label: "100% Exploded", progress: 1.0 },
];

/**
 * Development-only 89-component exploded assembly debugger.
 * Caller renders strictly when process.env.NODE_ENV !== "production".
 */
export function KairosExplosionDebug({
  visible,
  snapshot,
  verification,
  syncScrollToExplosion,
  onTogglePanel,
  onScrubProgress,
  onExplode,
  onReassemble,
  onResetAssembly,
  onToggleSyncScroll,
}: KairosExplosionDebugProps) {
  const pct = (snapshot.progress * 100).toFixed(1);

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-3 text-xs font-mono text-emerald-100 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
          <span className="uppercase tracking-wider text-emerald-300 font-semibold">
            Dev Explosion Assembly Debugger
          </span>
          <span className="rounded bg-black/50 px-2 py-0.5 text-[10px] text-zinc-300 border border-white/10">
            {snapshot.stateLabel} · {pct}%
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onResetAssembly}
            className="rounded-md border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            Reset Assembly
          </button>
          <button
            type="button"
            onClick={onTogglePanel}
            className="rounded-md border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] text-zinc-300 hover:bg-white/10 cursor-pointer"
          >
            {visible ? "Collapse Explosion" : "Expand Explosion"}
          </button>
        </div>
      </div>

      {visible && (
        <div className="space-y-3 pt-2 border-t border-emerald-500/20">
          {/* Manual Slider + Play Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label
              htmlFor="kairos-explosion-progress"
              className="text-[11px] text-emerald-200 shrink-0"
            >
              Explosion Progress ({pct}%)
            </label>
            <input
              id="kairos-explosion-progress"
              aria-label="Manual explosion progress slider"
              type="range"
              min={0}
              max={1}
              step={0.005}
              value={snapshot.progress}
              onChange={(e) => onScrubProgress(parseFloat(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onExplode}
              className="rounded-md border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 text-[11px] text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
            >
              Animate Explode
            </button>
            <button
              type="button"
              onClick={onReassemble}
              className="rounded-md border border-blue-400/40 bg-blue-500/20 px-2.5 py-1 text-[11px] text-blue-200 hover:bg-blue-500/30 cursor-pointer"
            >
              Animate Reassemble
            </button>
            <button
              type="button"
              aria-pressed={syncScrollToExplosion}
              onClick={onToggleSyncScroll}
              className={`rounded-md border px-2.5 py-1 text-[11px] cursor-pointer transition-colors ${
                syncScrollToExplosion
                  ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                  : "border-white/15 bg-black/50 text-zinc-300 hover:bg-white/10"
              }`}
            >
              {syncScrollToExplosion
                ? "Scroll -> Explosion: ON"
                : "Scroll -> Explosion: OFF"}
            </button>
          </div>

          {/* Preset Assembly State Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_STEPS.map((step) => (
              <button
                key={step.label}
                type="button"
                onClick={() => onScrubProgress(step.progress)}
                className="rounded border border-white/10 bg-black/45 px-2 py-1 text-[10px] text-zinc-300 hover:border-emerald-400/40 hover:text-white cursor-pointer"
              >
                {step.label}
              </button>
            ))}
          </div>

          {/* Diagnostic Readout Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-[11px]">
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">STATE</span>
              <span className="text-white font-semibold">{snapshot.stateLabel}</span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">PROGRESS</span>
              <span className="text-emerald-300">
                {pct}% ({snapshot.progress.toFixed(3)})
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">CURRENT GROUP</span>
              <span className="text-cyan-300 truncate block">
                {snapshot.activeGroup} · {snapshot.activeGroupLabel}
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">ANIMATED NODES</span>
              <span className="text-amber-300">
                {snapshot.animatedNodeCount} / {snapshot.totalNodeCount}
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">MISSING / ERR</span>
              <span className="text-emerald-300">
                {snapshot.missingNodeCount} missing ·{" "}
                {verification
                  ? `${verification.maxGlbPositionErrorMm.toExponential(1)} mm`
                  : "pending"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

