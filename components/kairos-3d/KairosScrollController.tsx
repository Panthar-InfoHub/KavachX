"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  KAIROS_MASTER_SCENES,
  type KairosMasterSceneMeta,
} from "@/lib/kairos/master-timeline";
import type { KairosCameraMode } from "./KairosScene";
import { KairosViewer, type KairosViewerHandle } from "./KairosViewer";

gsap.registerPlugin(ScrollTrigger);

/**
 * Orchestrates the Stage 6D authoritative master pinned ScrollTrigger,
 * synchronizing camera spline paths, FOV, look-at targets, and 89-component
 * exploded assembly deterministically without competing timelines or RAF loops.
 */
export function KairosScrollController() {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<KairosViewerHandle | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const playbackTweenRef = useRef<gsap.core.Tween | null>(null);

  const [cameraMode, setCameraMode] = useState<KairosCameraMode>("CINEMATIC");
  const [activeScene, setActiveScene] = useState<KairosMasterSceneMeta>(
    KAIROS_MASTER_SCENES[0]
  );

  const cameraModeRef = useRef<KairosCameraMode>(cameraMode);
  useEffect(() => {
    cameraModeRef.current = cameraMode;
  }, [cameraMode]);

  const stopPlaybackTween = useCallback(() => {
    if (playbackTweenRef.current) {
      playbackTweenRef.current.kill();
      playbackTweenRef.current = null;
    }
  }, []);

  useEffect(() => {
    const triggerEl = triggerRef.current;
    const pinEl = pinRef.current;
    if (!triggerEl || !pinEl) return;

    const getScrollDistance = () =>
      window.innerWidth < 768 ? 2200 : 3200;

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      pin: pinEl,
      pinSpacing: true,
      anticipatePin: 1,
      start: "top top",
      end: () => `+=${getScrollDistance()}`,
      scrub: 0.55,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${p})`;
        }
        if (cameraModeRef.current === "CINEMATIC") {
          viewerRef.current?.setMasterProgress(p);
        }
      },
    });
    scrollTriggerRef.current = st;

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      stopPlaybackTween();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      st.kill();
      scrollTriggerRef.current = null;
    };
  }, [stopPlaybackTween]);

  const handleModeChange = useCallback(
    (nextMode: KairosCameraMode) => {
      stopPlaybackTween();
      setCameraMode(nextMode);
      if (nextMode === "CINEMATIC") {
        const currentProgress = scrollTriggerRef.current?.progress ?? 0;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${currentProgress})`;
        }
        requestAnimationFrame(() => {
          viewerRef.current?.setMasterProgress(currentProgress);
        });
      }
    },
    [stopPlaybackTween]
  );

  const handleResetView = useCallback(() => {
    stopPlaybackTween();
    setCameraMode("MANUAL");
    requestAnimationFrame(() => {
      viewerRef.current?.resetCamera();
    });
  }, [stopPlaybackTween]);

  const handleJumpToScene = useCallback(
    (scene: KairosMasterSceneMeta) => {
      stopPlaybackTween();
      setCameraMode("CINEMATIC");
      const st = scrollTriggerRef.current;
      const targetProgress =
        scene.id === "SCENE_01"
          ? 0.0
          : scene.id === "SCENE_06"
            ? 0.96
            : 0.5 * (scene.startProgress + scene.endProgress);

      if (st) {
        const targetScroll = st.start + (st.end - st.start) * targetProgress;
        window.scrollTo({
          top: Math.round(targetScroll),
          behavior: "instant",
        });
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${targetProgress})`;
      }
      requestAnimationFrame(() => {
        viewerRef.current?.setMasterProgress(targetProgress);
      });
    },
    [stopPlaybackTween]
  );

  const handlePlayDirection = useCallback(
    (direction: "FORWARD" | "REVERSE") => {
      stopPlaybackTween();
      setCameraMode("CINEMATIC");
      const st = scrollTriggerRef.current;
      if (!st) return;

      const fromP = direction === "FORWARD" ? 0 : 1;
      const toP = direction === "FORWARD" ? 1 : 0;
      const proxy = { p: fromP };

      window.scrollTo({
        top: Math.round(st.start + (st.end - st.start) * fromP),
        behavior: "instant",
      });
      viewerRef.current?.setMasterProgress(fromP);

      playbackTweenRef.current = gsap.to(proxy, {
        p: toP,
        duration: 2.0,
        ease: "power1.inOut",
        onUpdate: () => {
          const y = st.start + (st.end - st.start) * proxy.p;
          window.scrollTo({ top: Math.round(y), behavior: "instant" });
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${proxy.p})`;
          }
          viewerRef.current?.setMasterProgress(proxy.p);
        },
        onComplete: () => {
          playbackTweenRef.current = null;
          viewerRef.current?.setMasterProgress(toP);
        },
      });
    },
    [stopPlaybackTween]
  );

  const handleResetExperience = useCallback(() => {
    stopPlaybackTween();
    setCameraMode("CINEMATIC");
    const st = scrollTriggerRef.current;
    window.scrollTo({
      top: Math.round(st?.start ?? 0),
      behavior: "instant",
    });
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
    requestAnimationFrame(() => {
      viewerRef.current?.resetAssembly();
      viewerRef.current?.setMasterProgress(0);
    });
  }, [stopPlaybackTween]);

  return (
    <section
      ref={triggerRef}
      aria-label="Kairos Edge Box master cinematic showcase"
      className="relative w-full overflow-x-clip"
    >
      <div
        ref={pinRef}
        className="w-full max-w-[100vw] min-h-screen flex flex-col justify-center pt-20 pb-4 sm:pt-24 sm:pb-6 px-4 sm:px-6 lg:px-8 bg-black"
      >
        <div className="mx-auto w-full max-w-6xl space-y-3">
          {/* Header & 6-Scene Storyboard Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-400">
                STAGE 6D · MASTER CINEMATIC TIMELINE &amp; 89-NODE ASSEMBLY
              </p>
              <h1 className="text-2xl sm:text-3xl font-heading font-semibold tracking-tight text-white">
                Kairos Edge Box · Hardware Showcase
              </h1>
            </div>

            <div
              role="navigation"
              aria-label="Kairos Edge Box showcase chapters"
              className="flex flex-wrap lg:flex-nowrap items-center gap-1.5"
            >
              {KAIROS_MASTER_SCENES.map((scene) => {
                const isActive =
                  cameraMode === "CINEMATIC" && activeScene.id === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Jump to Scene ${scene.code}: ${scene.title}`}
                    title={`Scene ${scene.code}: ${scene.title}`}
                    onClick={() => handleJumpToScene(scene)}
                    className={`whitespace-nowrap rounded-lg border px-2 py-1.5 text-[11px] font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isActive
                        ? "border-blue-400/50 bg-blue-500/20 text-blue-200"
                        : "border-white/10 bg-zinc-950/70 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                    }`}
                  >
                    <span className="text-blue-400 sm:mr-1">{scene.code}</span>
                    <span className="hidden sm:inline">{scene.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Scene Caption + Scrubbed Progress Bar */}
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs">
              <p className="text-zinc-200 font-medium" aria-live="polite">
                {cameraMode === "CINEMATIC" ? (
                  <>
                    <span className="font-mono text-blue-400 mr-2">
                      SCENE {activeScene.code}
                    </span>
                    {activeScene.title}
                    <span className="hidden sm:inline text-zinc-400 font-normal">
                      {" "}
                      — {activeScene.subtitle}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-mono text-emerald-400 mr-2">
                      MANUAL ORBIT
                    </span>
                    Free inspection enabled — switch back to Cinematic Scroll anytime
                  </>
                )}
              </p>
              <span className="text-[11px] font-mono text-zinc-500 shrink-0">
                /models/kairos_edge_box.glb · 120×120×55 mm
              </span>
            </div>

            <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>

          {/* Main 3D Viewport */}
          <KairosViewer
            ref={viewerRef}
            cameraMode={cameraMode}
            onCameraModeChange={handleModeChange}
            activeScene={activeScene}
            onActiveSceneChange={setActiveScene}
            onRequestReset={handleResetView}
            onJumpToScene={handleJumpToScene}
            onPlayForward={() => handlePlayDirection("FORWARD")}
            onPlayReverse={() => handlePlayDirection("REVERSE")}
            onResetExperience={handleResetExperience}
            progressBarRef={progressBarRef}
            showModeToggle
            viewportClassName="h-[340px] sm:h-[450px] lg:h-[500px]"
          />
        </div>
      </div>
    </section>
  );
}
