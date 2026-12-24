"use client";

import { KAIROS_MASTER_SCENES, type KairosMasterSceneMeta } from "@/lib/kairos/master-timeline";
import type { KairosMasterDebugSnapshot } from "./KairosScene";

interface KairosCameraDebugProps {
  visible: boolean;
  showGizmos: boolean;
  snapshot: KairosMasterDebugSnapshot;
  onToggleDebugPanel: () => void;
  onToggleGizmos: () => void;
  onScrubProgress: (progress: number) => void;
  onJumpToScene: (scene: KairosMasterSceneMeta) => void;
  onTestForward: () => void;
  onTestReverse: () => void;
  onResetExperience: () => void;
}

/**
 * Development-only master timeline & camera spline diagnostic HUD.
 * Caller renders this strictly when process.env.NODE_ENV !== "production".
 */
export function KairosCameraDebug({
  visible,
  showGizmos,
  snapshot,
  onToggleDebugPanel,
  onToggleGizmos,
  onScrubProgress,
  onJumpToScene,
  onTestForward,
  onTestReverse,
  onResetExperience,
}: KairosCameraDebugProps) {
  const scrollPct = (snapshot.scrollProgress * 100).toFixed(1);
  const camPct = (snapshot.cameraProgress * 100).toFixed(1);
  const expPct = (snapshot.explosionProgress * 100).toFixed(1);

  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 px-4 py-3 text-xs font-mono text-amber-100 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
          <span className="uppercase tracking-wider text-amber-300 font-semibold">
            Dev Master Timeline &amp; Camera Debugger
          </span>
          <span className="rounded bg-black/50 px-2 py-0.5 text-[10px] text-zinc-300 border border-white/10">
            SCENE {snapshot.scene.code} · {scrollPct}% · EXP {expPct}%
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onResetExperience}
            className="rounded-md border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            Reset Full Experience
          </button>
          <button
            type="button"
            onClick={onToggleGizmos}
            className={`rounded-md border px-2.5 py-1 text-[11px] cursor-pointer transition-colors ${
              showGizmos
                ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                : "border-white/15 bg-black/50 text-zinc-300 hover:bg-white/10"
            }`}
          >
            {showGizmos ? "3D Spline Gizmos: ON" : "3D Spline Gizmos: OFF"}
          </button>
          <button
            type="button"
            onClick={onToggleDebugPanel}
            className="rounded-md border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] text-zinc-300 hover:bg-white/10 cursor-pointer"
          >
            {visible ? "Collapse" : "Expand"}
          </button>
        </div>
      </div>

      {visible && (
        <div className="space-y-3 pt-2 border-t border-amber-500/20">
          {/* Manual Master Progress Scrubber */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label
              htmlFor="kairos-debug-progress"
              className="text-[11px] text-amber-200 shrink-0"
            >
              Master Progress ({scrollPct}%)
            </label>
            <input
              id="kairos-debug-progress"
              aria-label="Manual master timeline progress"
              type="range"
              min={0}
              max={1}
              step={0.005}
              value={snapshot.scrollProgress}
              onChange={(e) => onScrubProgress(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Scene Jumps + Forward/Reverse Transition Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {KAIROS_MASTER_SCENES.map((sc) => {
                const isActive = sc.id === snapshot.scene.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => onJumpToScene(sc)}
                    className={`rounded border px-2 py-1 text-[10px] cursor-pointer transition-colors ${
                      isActive
                        ? "border-amber-400/60 bg-amber-500/25 text-amber-100"
                        : "border-white/10 bg-black/45 text-zinc-300 hover:border-amber-400/40 hover:text-white"
                    }`}
                  >
                    {sc.code} · {sc.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onTestForward}
                className="rounded-md border border-blue-400/40 bg-blue-500/20 px-2.5 py-1 text-[11px] text-blue-200 hover:bg-blue-500/30 cursor-pointer"
              >
                Play Forward (0→1)
              </button>
              <button
                type="button"
                onClick={onTestReverse}
                className="rounded-md border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 text-[11px] text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
              >
                Play Reverse (1→0)
              </button>
            </div>
          </div>

          {/* Stage 6D Telemetry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px]">
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">SCROLL PROGRESS</span>
              <span className="text-white font-semibold">
                {scrollPct}% ({snapshot.scrollProgress.toFixed(3)})
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">ACTIVE SCENE</span>
              <span className="text-amber-200 truncate block">
                {snapshot.scene.code} · {snapshot.scene.title}
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">CAMERA / EXPLOSION</span>
              <span className="text-cyan-300">
                Cam {camPct}% · Exp {expPct}%
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">ASSEMBLY / GROUP</span>
              <span className="text-emerald-300 truncate block">
                {snapshot.assemblyState} · {snapshot.activeGroup}
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10 sm:col-span-2">
              <span className="text-zinc-400 block">CAMERA POSITION (m)</span>
              <span className="text-cyan-300">
                [{snapshot.cameraPosition.map((v) => v.toFixed(3)).join(", ")}]
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">CAMERA TARGET (m)</span>
              <span className="text-amber-300">
                [{snapshot.cameraTarget.map((v) => v.toFixed(3)).join(", ")}]
              </span>
            </div>
            <div className="rounded-lg bg-black/50 px-3 py-2 border border-white/10">
              <span className="text-zinc-400 block">FOV / CLEARANCE</span>
              <span className="text-emerald-300">
                {snapshot.fov.toFixed(1)}° · {snapshot.enclosureClearanceMm.toFixed(1)} mm clear
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
