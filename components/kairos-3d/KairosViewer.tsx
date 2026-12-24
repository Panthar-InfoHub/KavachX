"use client";

import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  RotateCcw,
  RefreshCw,
  Play,
  Pause,
  Box,
  Layers,
  AlertTriangle,
  X,
  Compass,
  Film,
} from "lucide-react";
import {
  KAIROS_MASTER_SCENES,
  type KairosMasterSceneMeta,
} from "@/lib/kairos/master-timeline";
import type {
  KairosExplosionSnapshot,
  KairosExplosionVerification,
} from "@/lib/kairos/explosion-controller";
import { KairosCameraDebug } from "./KairosCameraDebug";
import { KairosExplosionDebug } from "./KairosExplosionDebug";
import {
  KairosScene,
  type KairosCameraMode,
  type KairosMasterDebugSnapshot,
  type KairosSceneHandle,
} from "./KairosScene";
import {
  KAIROS_EXPECTED_SHA256,
  type KairosComponentSelection,
  type KairosLoadStats,
} from "./kairos-model-config";

function subscribeReducedMotion(callback: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

const INITIAL_DEBUG_SNAPSHOT: KairosMasterDebugSnapshot = {
  scrollProgress: 0,
  scene: KAIROS_MASTER_SCENES[0],
  cameraProgress: 0,
  explosionProgress: 0,
  assemblyState: "ASSEMBLED",
  activeGroup: "MAIN_ENCLOSURE",
  activeGroupLabel: "Assembled",
  cameraPosition: [0.275, 0.178, 0.295],
  cameraTarget: [0, 0.018, 0],
  fov: 32,
  enclosureClearanceMm: 317.7,
};

const INITIAL_EXPLOSION_SNAPSHOT: KairosExplosionSnapshot = {
  progress: 0,
  stateLabel: "ASSEMBLED",
  activeGroup: "MAIN_ENCLOSURE",
  activeGroupLabel: "Assembled",
  animatedNodeCount: 0,
  missingNodeCount: 0,
  totalNodeCount: 89,
};

export interface KairosViewerHandle {
  setMasterProgress: (progress: number) => void;
  setCinematicProgress: (progress: number) => void;
  setExplosionProgress: (progress: number) => void;
  explodeAssembly: (duration?: number) => void;
  reassembleAssembly: (duration?: number) => void;
  resetAssembly: () => void;
  resetCamera: () => void;
}

interface KairosViewerProps {
  /** Controlled camera mode when driven by KairosScrollController; defaults to MANUAL standalone */
  cameraMode?: KairosCameraMode;
  onCameraModeChange?: (mode: KairosCameraMode) => void;
  activeScene?: KairosMasterSceneMeta;
  onActiveSceneChange?: (scene: KairosMasterSceneMeta) => void;
  onRequestReset?: () => void;
  onJumpToScene?: (scene: KairosMasterSceneMeta) => void;
  onPlayForward?: () => void;
  onPlayReverse?: () => void;
  onResetExperience?: () => void;
  progressBarRef?: React.RefObject<HTMLDivElement | null>;
  viewportClassName?: string;
  showModeToggle?: boolean;
}

export const KairosViewer = forwardRef<KairosViewerHandle, KairosViewerProps>(
  function KairosViewer(
    {
      cameraMode: controlledMode,
      onCameraModeChange,
      activeScene: controlledScene,
      onActiveSceneChange,
      onRequestReset,
      onJumpToScene,
      onPlayForward,
      onPlayReverse,
      onResetExperience,
      progressBarRef,
      viewportClassName,
      showModeToggle = false,
    },
    ref
  ) {
    const sceneRef = useRef<KairosSceneHandle | null>(null);
    const [mountKey, setMountKey] = useState(0);
    const [progress, setProgress] = useState(0);
    const [stats, setStats] = useState<KairosLoadStats | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [contextLost, setContextLost] = useState(false);
    const [internalMode, setInternalMode] = useState<KairosCameraMode>(
      controlledMode ?? "MANUAL"
    );
    const [autoRotate, setAutoRotate] = useState(false);
    const [selectedPart, setSelectedPart] = useState<KairosComponentSelection | null>(
      null
    );
    const [internalScene, setInternalScene] = useState<KairosMasterSceneMeta>(
      KAIROS_MASTER_SCENES[0]
    );

    // Development-only master timeline, camera & explosion debug state
    const isDev = process.env.NODE_ENV !== "production";
    const [debugExpanded, setDebugExpanded] = useState(false);
    const [debugGizmos, setDebugGizmos] = useState(false);
    const [debugSnapshot, setDebugSnapshot] = useState<KairosMasterDebugSnapshot>(
      INITIAL_DEBUG_SNAPSHOT
    );
    const [explosionExpanded, setExplosionExpanded] = useState(false);
    const [explosionVerification, setExplosionVerification] =
      useState<KairosExplosionVerification | null>(null);
    const [explosionSnapshot, setExplosionSnapshot] =
      useState<KairosExplosionSnapshot>(INITIAL_EXPLOSION_SNAPSHOT);
    const lastSceneIdRef = useRef<string>(KAIROS_MASTER_SCENES[0].id);
    const debugExpandedRef = useRef(debugExpanded);
    debugExpandedRef.current = debugExpanded;
    const explosionExpandedRef = useRef(explosionExpanded);
    explosionExpandedRef.current = explosionExpanded;
    const lastExplosionStateRef = useRef<string>("ASSEMBLED");

    const cameraMode = controlledMode ?? internalMode;
    const activeScene = controlledScene ?? internalScene;

    const setCameraMode = useCallback(
      (mode: KairosCameraMode) => {
        if (onCameraModeChange) {
          onCameraModeChange(mode);
        } else {
          setInternalMode(mode);
        }
        if (mode === "CINEMATIC") {
          setAutoRotate(false);
          setSelectedPart(null);
          sceneRef.current?.clearSelection();
        }
      },
      [onCameraModeChange]
    );

    const reducedMotion = useSyncExternalStore(
      subscribeReducedMotion,
      getReducedMotionSnapshot,
      getReducedMotionServerSnapshot
    );

    useImperativeHandle(
      ref,
      () => ({
        setMasterProgress: (p: number) => {
          sceneRef.current?.setMasterProgress(p);
        },
        setCinematicProgress: (p: number) => {
          sceneRef.current?.setMasterProgress(p);
        },
        setExplosionProgress: (p: number) => {
          sceneRef.current?.setExplosionProgress(p);
        },
        explodeAssembly: (duration?: number) => {
          sceneRef.current?.explodeAssembly(duration);
        },
        reassembleAssembly: (duration?: number) => {
          sceneRef.current?.reassembleAssembly(duration);
        },
        resetAssembly: () => {
          sceneRef.current?.resetAssembly();
        },
        resetCamera: () => {
          sceneRef.current?.resetCamera();
        },
      }),
      []
    );

    const handleLoaded = useCallback((loadedStats: KairosLoadStats) => {
      setStats(loadedStats);
      setProgress(100);
      setError(null);
    }, []);

    const handleError = useCallback((message: string) => {
      setError(message);
    }, []);

    const handleRetry = useCallback(() => {
      setError(null);
      setContextLost(false);
      setStats(null);
      setProgress(0);
      setSelectedPart(null);
      setMountKey((k) => k + 1);
    }, []);

    const handleExplosionVerified = useCallback(
      (verification: KairosExplosionVerification) => {
        setExplosionVerification(verification);
      },
      []
    );

    const handleExplosionSnapshot = useCallback(
      (snap: KairosExplosionSnapshot) => {
        if (!isDev) return;
        if (
          explosionExpandedRef.current ||
          snap.stateLabel !== lastExplosionStateRef.current
        ) {
          lastExplosionStateRef.current = snap.stateLabel;
          setExplosionSnapshot(snap);
        }
      },
      [isDev]
    );

    const handleMasterSnapshot = useCallback(
      (snap: KairosMasterDebugSnapshot) => {
        if (snap.scene.id !== lastSceneIdRef.current) {
          lastSceneIdRef.current = snap.scene.id;
          setInternalScene(snap.scene);
          onActiveSceneChange?.(snap.scene);
        }
        if (isDev && debugExpandedRef.current) {
          setDebugSnapshot(snap);
        }
      },
      [isDev, onActiveSceneChange]
    );

    const handleResetClick = useCallback(() => {
      if (onRequestReset) {
        onRequestReset();
        return;
      }
      setAutoRotate(false);
      if (cameraMode === "CINEMATIC") {
        setCameraMode("MANUAL");
        requestAnimationFrame(() => {
          sceneRef.current?.resetCamera();
        });
      } else {
        sceneRef.current?.resetCamera();
      }
    }, [cameraMode, onRequestReset, setCameraMode]);

    const handleDebugScrub = useCallback(
      (p: number) => {
        if (cameraMode !== "CINEMATIC") {
          setCameraMode("CINEMATIC");
        }
        sceneRef.current?.setMasterProgress(p);
        if (progressBarRef?.current) {
          progressBarRef.current.style.transform = `scaleX(${p})`;
        }
      },
      [cameraMode, progressBarRef, setCameraMode]
    );

    const isLoading = !stats && !error;

    return (
      <div className="w-full space-y-4">
        <div
          className={`relative w-full ${
            viewportClassName ?? "h-[440px] sm:h-[540px] lg:h-[620px]"
          } rounded-2xl border border-white/10 bg-[#090b10] overflow-hidden shadow-2xl`}
        >
          {/* Three.js WebGL Viewport */}
          {!error && (
            <KairosScene
              key={mountKey}
              ref={sceneRef}
              cameraMode={cameraMode}
              cinematicProgress={0}
              autoRotate={autoRotate}
              reducedMotion={reducedMotion}
              debugGizmosVisible={isDev && debugGizmos}
              onProgress={setProgress}
              onLoaded={handleLoaded}
              onError={handleError}
              onContextStatusChange={(status) => setContextLost(status === "lost")}
              onSelectComponent={setSelectedPart}
              onMasterSnapshot={handleMasterSnapshot}
              onExplosionVerified={handleExplosionVerified}
              onExplosionSnapshot={handleExplosionSnapshot}
            />
          )}

          {/* Recoverable WebGL Context-Lost Overlay (keeps canvas mounted for auto-restore) */}
          {contextLost && !error && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 z-25 flex flex-col items-center justify-center bg-[#090b10]/90 backdrop-blur-sm px-6 text-center"
            >
              <div className="max-w-sm space-y-3 rounded-xl border border-amber-500/25 bg-zinc-950/90 p-5">
                <p className="text-xs font-mono uppercase tracking-wider text-amber-300">
                  WebGL Context Paused
                </p>
                <p className="text-xs text-zinc-400">
                  Waiting for browser graphics context restoration…
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Reload Viewer
                </button>
              </div>
            </div>
          )}

          {/* Zero-KB SVG Hardware Silhouette Poster + Loading Overlay */}
          {isLoading && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#090b10]/95 backdrop-blur-sm px-6 text-center"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 180 110"
                className="w-40 h-24 mb-4 opacity-30 text-blue-400"
                fill="none"
              >
                <path
                  d="M90 12 L152 34 L152 72 L90 96 L28 72 L28 34 Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M28 34 L90 56 L152 34 M90 56 L90 96"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />
                <ellipse
                  cx="90"
                  cy="34"
                  rx="24"
                  ry="8"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.45"
                />
              </svg>
              <div className="w-full max-w-xs space-y-3">
                <div className="flex items-center justify-between text-xs font-mono tracking-wider text-zinc-400">
                  <span>LOADING KAIROS HARDWARE</span>
                  <span className="text-white tabular-nums">{progress}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-[width] duration-150 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-zinc-500">
                  Streaming 89 animated assemblies (90 scene nodes · 4.5 MB GLB)
                </p>
              </div>
            </div>
          )}

          {/* Static Fallback when WebGL is Unsupported or Asset Load Fails */}
          {error && (
            <div
              role="alert"
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#090b10] px-6 py-6 text-center"
            >
              <div className="max-w-lg w-full grid grid-cols-1 sm:grid-cols-2 items-center gap-4 rounded-xl border border-red-500/20 bg-zinc-950/90 p-5 text-left">
                <div className="overflow-hidden rounded-lg border border-white/10 bg-black/70 aspect-video sm:aspect-square flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/kairos-edge-box-clean.png"
                    alt="Kairos Edge Box hardware exterior preview"
                    className="h-full w-full object-contain p-2"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <h2 className="text-sm font-heading font-semibold text-white">
                      Interactive 3D Unavailable
                    </h2>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{error}</p>
                  <p className="text-[11px] font-mono text-zinc-500">
                    Kairos Edge Box · 120 × 120 × 55 mm · 89 CAD Assemblies
                  </p>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Viewer
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Responsive Top Overlay Header (Badges + Selected Component Card) */}
          <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/65 px-3 py-1.5 text-[11px] font-mono tracking-wider text-zinc-300 backdrop-blur-md">
                <Box className="h-3.5 w-3.5 text-blue-400" />
                KAIROS EDGE BOX · 120 × 120 × 55 mm
              </span>
              {stats && (
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-950/40 px-3 py-1.5 text-[11px] font-mono text-emerald-300 backdrop-blur-md">
                  <Layers className="h-3 w-3" />
                  {stats.expectedNodeCount - stats.missingNodes.length}/{stats.expectedNodeCount} ANIMATED · {stats.meshNodeCount} SCENE NODES
                </span>
              )}
            </div>

            {selectedPart && (
              <div className="pointer-events-auto self-start sm:self-auto max-w-full sm:max-w-xs rounded-xl border border-white/15 bg-black/80 px-3.5 py-2.5 text-left backdrop-blur-md shadow-lg">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-blue-400">
                      Selected Component
                    </p>
                    <p className="truncate text-xs font-mono font-semibold text-white mt-0.5">
                      {selectedPart.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Clear selected component"
                    onClick={() => sceneRef.current?.clearSelection()}
                    className="rounded text-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors p-0.5 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-1 text-[11px] text-zinc-400 truncate">
                  {selectedPart.triangles.toLocaleString()} tris ·{" "}
                  {selectedPart.materials.join(", ") || "Default PBR"}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Floating Studio Control Bar */}
          <div className="absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 sm:gap-2">
              {showModeToggle && (
                <div
                  role="group"
                  aria-label="Camera control mode"
                  className="inline-flex rounded-lg border border-white/15 bg-black/80 p-0.5 backdrop-blur-md"
                >
                  <button
                    type="button"
                    aria-pressed={cameraMode === "CINEMATIC"}
                    onClick={() => setCameraMode("CINEMATIC")}
                    disabled={isLoading || Boolean(error)}
                    className={`inline-flex min-h-8 sm:min-h-9 items-center gap-1.5 rounded-md px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-40 ${
                      cameraMode === "CINEMATIC"
                        ? "bg-blue-500/25 text-blue-200 border border-blue-400/40"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    <Film className="h-3.5 w-3.5" />
                    <span>Cinematic</span>
                    <span className="hidden sm:inline">&nbsp;Scroll</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={cameraMode === "MANUAL"}
                    onClick={() => setCameraMode("MANUAL")}
                    disabled={isLoading || Boolean(error)}
                    className={`inline-flex min-h-8 sm:min-h-9 items-center gap-1.5 rounded-md px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-40 ${
                      cameraMode === "MANUAL"
                        ? "bg-white/15 text-white border border-white/25"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>Manual</span>
                    <span className="hidden sm:inline">&nbsp;Orbit</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                aria-label="Reset 3D camera view"
                onClick={handleResetClick}
                disabled={isLoading || Boolean(error)}
                className="inline-flex min-h-9 sm:min-h-10 items-center gap-1.5 sm:gap-2 rounded-lg border border-white/15 bg-black/75 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium text-zinc-100 backdrop-blur-md hover:bg-white/10 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-40 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
                <span className="hidden sm:inline">&nbsp;View</span>
              </button>

              {cameraMode === "MANUAL" && (
                <button
                  type="button"
                  aria-pressed={autoRotate}
                  onClick={() => setAutoRotate((v) => !v)}
                  disabled={isLoading || Boolean(error)}
                  className={`inline-flex min-h-9 sm:min-h-10 items-center gap-1.5 sm:gap-2 rounded-lg border px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-40 transition-colors cursor-pointer ${
                    autoRotate
                      ? "border-blue-400/50 bg-blue-500/20 text-blue-200 hover:bg-blue-500/30"
                      : "border-white/15 bg-black/75 text-zinc-200 hover:bg-white/10 hover:border-white/25"
                  }`}
                >
                  {autoRotate ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                  {autoRotate ? "Auto-Rotate On" : "Auto-Rotate"}
                </button>
              )}
            </div>

            <div className="hidden md:flex items-center gap-2 rounded-lg border border-white/10 bg-black/70 px-3 py-2 text-[11px] font-mono text-zinc-300 backdrop-blur-md">
              {cameraMode === "CINEMATIC" ? (
                <span>
                  <span className="text-blue-400">SCENE {activeScene.code}</span> ·{" "}
                  {activeScene.title} · Scroll to scrub
                </span>
              ) : (
                <span>Drag to orbit · Scroll to zoom · Click hardware part to inspect</span>
              )}
            </div>
          </div>
        </div>

        {/* Development-only Master Timeline & Explosion Debuggers (stripped in production builds) */}
        {isDev && (
          <div className="space-y-3">
            <KairosCameraDebug
              visible={debugExpanded}
              showGizmos={debugGizmos}
              snapshot={debugSnapshot}
              onToggleDebugPanel={() => setDebugExpanded((v) => !v)}
              onToggleGizmos={() => setDebugGizmos((v) => !v)}
              onScrubProgress={handleDebugScrub}
              onJumpToScene={(scene) => onJumpToScene?.(scene)}
              onTestForward={() => onPlayForward?.()}
              onTestReverse={() => onPlayReverse?.()}
              onResetExperience={() => onResetExperience?.()}
            />
            <KairosExplosionDebug
              visible={explosionExpanded}
              snapshot={explosionSnapshot}
              verification={explosionVerification}
              syncScrollToExplosion={true}
              onTogglePanel={() => setExplosionExpanded((v) => !v)}
              onScrubProgress={(p) => sceneRef.current?.setExplosionProgress(p)}
              onExplode={() => sceneRef.current?.explodeAssembly()}
              onReassemble={() => sceneRef.current?.reassembleAssembly()}
              onResetAssembly={() => sceneRef.current?.resetAssembly()}
              onToggleSyncScroll={() => {}}
            />
          </div>
        )}

        {/* Live GLB Telemetry Strip */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                Mesh Nodes
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-white">
                {stats.expectedNodeCount - stats.missingNodes.length} / {stats.expectedNodeCount}
                {stats.allNodesVerified ? " Verified" : " Mismatch"}
                <span className="ml-1.5 text-[11px] font-normal text-zinc-400">
                  ({stats.meshNodeCount} total)
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                Triangles / Prims
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-white">
                {stats.triangleCount.toLocaleString()} / {stats.primitiveCount}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                Active Materials
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-white">
                {stats.materialCount} PBR
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                Loaded Bounds
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-white">
                {stats.dimensionsMm.width} × {stats.dimensionsMm.depth} ×{" "}
                {stats.dimensionsMm.height} mm
              </p>
            </div>
          </div>
        )}
        {process.env.NODE_ENV === "development" && stats && (
          <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-950/20 px-4 py-3 font-mono text-[11px] text-zinc-300">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="font-semibold uppercase tracking-wider text-amber-300">
                Dev Asset Diagnostic (Phase 3E.1 Production)
              </span>
              <span
                className={
                  stats.sha256Verified
                    ? "rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300"
                    : "rounded-full border border-rose-500/40 bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-rose-300"
                }
              >
                {stats.sha256Verified
                  ? "PHASE 3E.1 — SHA-256 VERIFIED"
                  : "SHA-256 MISMATCH"}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
              <p className="truncate">
                <span className="text-zinc-500">URL:</span>{" "}
                <span className="text-white">{stats.loadedUrl}</span>
              </p>
              <p>
                <span className="text-zinc-500">Size:</span>{" "}
                <span className="text-white">
                  {stats.loadedBytes?.toLocaleString()} B (
                  {((stats.loadedBytes ?? 0) / (1024 * 1024)).toFixed(2)} MB)
                </span>
              </p>
              <p className="truncate">
                <span className="text-zinc-500">Expected:</span>{" "}
                <span className="text-zinc-300">{KAIROS_EXPECTED_SHA256}</span>
              </p>
              <p className="truncate">
                <span className="text-zinc-500">Computed:</span>{" "}
                <span className="text-white">{stats.computedSha256}</span>
              </p>
              <p>
                <span className="text-zinc-500">PCB Prims:</span>{" "}
                <span className="text-white">{stats.pcbPrimitiveCount} primitives</span>
              </p>
              <p>
                <span className="text-zinc-500">PCB Bounds:</span>{" "}
                <span className="text-white">
                  {stats.pcbDimensionsMm
                    ? `${stats.pcbDimensionsMm.width} × ${stats.pcbDimensionsMm.depth} × ${stats.pcbDimensionsMm.height} mm`
                    : "n/a"}
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }
);
