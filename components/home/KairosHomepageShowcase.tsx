"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KairosSceneHandle } from "@/components/kairos-3d/KairosScene";

gsap.registerPlugin(ScrollTrigger);

// Dynamically load WebGL scene on client only when section nears viewport
const DynamicKairosScene = dynamic(
  () =>
    import("@/components/kairos-3d/KairosScene").then((m) => m.KairosScene),
  { ssr: false }
);

function subscribeReducedMotion(callback: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

/**
 * Pure, full-bleed white-background Kairos Edge Box cinematic 3D experience.
 * Zero headings, descriptions, buttons, borders, cards, or developer UI.
 *
 * Driven exclusively by a single authoritative GSAP ScrollTrigger scrubbed
 * across the original KairosMasterTimeline (Scenes 01–06, 89 animated nodes).
 */
export function KairosHomepageShowcase() {
  const triggerRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<KairosSceneHandle | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [shouldMountViewer, setShouldMountViewer] = useState(false);
  const [hasError, setHasError] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Lazy-mount the 3D scene as the section approaches the viewport
  // so the initial X hero paint is never blocked.
  useEffect(() => {
    if (shouldMountViewer) return;
    const el = triggerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldMountViewer(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountViewer(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [shouldMountViewer]);

  // Single authoritative ScrollTrigger pinned to full 100svh viewport
  useEffect(() => {
    const triggerEl = triggerRef.current;
    const pinEl = pinRef.current;
    if (!triggerEl || !pinEl) return;

    const getScrollDistance = () =>
      window.innerWidth < 768 ? 2400 : 3400;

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
        sceneRef.current?.setMasterProgress(self.progress);
      },
    });
    scrollTriggerRef.current = st;

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      st.kill();
      scrollTriggerRef.current = null;
    };
  }, []);

  const handleLoaded = useCallback(() => {
    const p = scrollTriggerRef.current?.progress ?? 0;
    requestAnimationFrame(() => {
      sceneRef.current?.setMasterProgress(p);
    });
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
  }, []);

  const handleNoop = useCallback(() => {}, []);

  return (
    <section
      ref={triggerRef}
      id="kairos-showcase"
      aria-label="Kairos Edge Box 3D showcase"
      className="relative w-full overflow-x-clip bg-[#E9EDF2]"
    >
      <div
        ref={pinRef}
        className="relative h-[100svh] w-full overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 62% 54% at 50% 46%, #F7F8FA 0%, #E9EDF2 52%, #E5EBF2 74%, #DCE2E9 100%)",
        }}
      >
        {shouldMountViewer && !hasError && (
          <DynamicKairosScene
            ref={sceneRef}
            cameraMode="CINEMATIC"
            cinematicProgress={0}
            autoRotate={false}
            reducedMotion={reducedMotion}
            theme="light"
            onProgress={handleNoop}
            onLoaded={handleLoaded}
            onError={handleError}
            onSelectComponent={handleNoop}
          />
        )}

        {hasError && (
          <div className="flex h-full w-full items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kairos-edge-box-clean.png"
              alt="Kairos Edge Box"
              className="h-auto max-h-[60svh] w-auto max-w-[80vw] object-contain"
            />
          </div>
        )}
      </div>
    </section>
  );
}
