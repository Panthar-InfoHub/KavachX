"use client";

import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import * as THREE from "three";
import {
  KairosCinematicCamera,
  type KairosCinematicSnapshot,
} from "@/lib/kairos/cinematic-camera";
import {
  KairosExplosionController,
  loadKairosAnimationManifest,
  type KairosExplosionSnapshot,
  type KairosExplosionVerification,
} from "@/lib/kairos/explosion-controller";
import {
  detectKairosGraphicsProfile,
  type KairosGraphicsProfileSpec,
} from "@/lib/kairos/graphics-profile";
import {
  KairosMasterTimeline,
  type KairosMasterSceneMeta,
} from "@/lib/kairos/master-timeline";
import {
  setupKairosPostProcessing,
  type KairosPostProcessingConfig,
  type KairosPostProcessingRig,
} from "@/lib/kairos/postprocessing";
import { createKairosControls, type KairosControlsHandle } from "./KairosControls";
import { setupKairosStudioLighting } from "./KairosLighting";
import {
  disposeKairosModel,
  loadKairosModel,
  resolveKairosComponentName,
} from "./KairosModel";
import {
  KAIROS_CAMERA_DEFAULT,
  type KairosComponentSelection,
  type KairosLoadStats,
} from "./kairos-model-config";

export type KairosCameraMode = "CINEMATIC" | "MANUAL";

export interface KairosMasterDebugSnapshot {
  scrollProgress: number;
  scene: KairosMasterSceneMeta;
  cameraProgress: number;
  explosionProgress: number;
  assemblyState: KairosExplosionSnapshot["stateLabel"];
  activeGroup: string;
  activeGroupLabel: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  fov: number;
  enclosureClearanceMm: number;
}

export interface KairosSceneHandle {
  resetCamera: () => void;
  clearSelection: () => void;
  setMasterProgress: (progress: number) => void;
  setCinematicProgress: (progress: number) => void;
  setExplosionProgress: (progress: number) => void;
  explodeAssembly: (duration?: number) => void;
  reassembleAssembly: (duration?: number) => void;
  resetAssembly: () => void;
}

interface KairosSceneProps {
  cameraMode: KairosCameraMode;
  cinematicProgress: number;
  autoRotate: boolean;
  reducedMotion: boolean;
  theme?: "dark" | "light";
  debugGizmosVisible?: boolean;
  onProgress: (percent: number) => void;
  onLoaded: (stats: KairosLoadStats) => void;
  onError: (message: string) => void;
  onSelectComponent: (selection: KairosComponentSelection | null) => void;
  onCinematicSnapshot?: (snapshot: KairosCinematicSnapshot) => void;
  onMasterSnapshot?: (snapshot: KairosMasterDebugSnapshot) => void;
  onExplosionVerified?: (verification: KairosExplosionVerification) => void;
  onExplosionSnapshot?: (snapshot: KairosExplosionSnapshot) => void;
  onContextStatusChange?: (status: "active" | "lost" | "restored") => void;
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function computeResponsiveDefaultFov(aspect: number): number {
  return aspect < 1.0
    ? Math.min(54, KAIROS_CAMERA_DEFAULT.fov / Math.max(0.7, aspect))
    : KAIROS_CAMERA_DEFAULT.fov;
}

function buildSplineDebugGroup(
  cinematicCam: KairosCinematicCamera
): {
  group: THREE.Group;
  targetMarker: THREE.Mesh;
  dispose: () => void;
} {
  const group = new THREE.Group();
  group.name = "__KAIROS_CAMERA_DEBUG__";

  const posPts = cinematicCam.samplePositionPath(160);
  const posGeo = new THREE.BufferGeometry().setFromPoints(posPts);
  const posMat = new THREE.LineBasicMaterial({ color: 0x22d3ee });
  const posLine = new THREE.Line(posGeo, posMat);
  group.add(posLine);

  const tgtPts = cinematicCam.sampleTargetPath(160);
  const tgtGeo = new THREE.BufferGeometry().setFromPoints(tgtPts);
  const tgtMat = new THREE.LineBasicMaterial({ color: 0xf59e0b });
  const tgtLine = new THREE.Line(tgtGeo, tgtMat);
  group.add(tgtLine);

  const wpGeo = new THREE.SphereGeometry(0.004, 12, 12);
  const wpMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  for (const wp of cinematicCam.getWaypoints()) {
    const m = new THREE.Mesh(wpGeo, wpMat);
    m.position.set(wp.position[0], wp.position[1], wp.position[2]);
    group.add(m);
  }

  const targetMarkerGeo = new THREE.SphereGeometry(0.0055, 16, 16);
  const targetMarkerMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
  const targetMarker = new THREE.Mesh(targetMarkerGeo, targetMarkerMat);
  group.add(targetMarker);

  return {
    group,
    targetMarker,
    dispose: () => {
      posGeo.dispose();
      posMat.dispose();
      tgtGeo.dispose();
      tgtMat.dispose();
      wpGeo.dispose();
      wpMat.dispose();
      targetMarkerGeo.dispose();
      targetMarkerMat.dispose();
    },
  };
}

export const KairosScene = forwardRef<KairosSceneHandle, KairosSceneProps>(
  function KairosScene(
    {
      cameraMode,
      cinematicProgress,
      autoRotate,
      reducedMotion,
      theme = "dark",
      debugGizmosVisible = false,
      onProgress,
      onLoaded,
      onError,
      onSelectComponent,
      onCinematicSnapshot,
      onMasterSnapshot,
      onExplosionVerified,
      onExplosionSnapshot,
      onContextStatusChange,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const controlsRef = useRef<KairosControlsHandle | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const masterTimelineRef = useRef<KairosMasterTimeline | null>(null);
    const cinematicCamRef = useRef<KairosCinematicCamera | null>(null);
    const explosionCtrlRef = useRef<KairosExplosionController | null>(null);
    const postProcessingRef = useRef<KairosPostProcessingRig | null>(null);
    const lightingRigRef = useRef<ReturnType<typeof setupKairosStudioLighting> | null>(null);
    const debugHandleRef = useRef<ReturnType<typeof buildSplineDebugGroup> | null>(null);

    const cameraModeRef = useRef<KairosCameraMode>(cameraMode);
    const themeRef = useRef<"dark" | "light">(theme);
    const progressRef = useRef<number>(cinematicProgress);
    const lastAppliedExplosionRef = useRef<number>(-1);
    const lastShadowExplosionRef = useRef<number>(-1);
    const reducedMotionRef = useRef<boolean>(reducedMotion);
    const autoRotateRef = useRef<boolean>(autoRotate);
    const requestRenderRef = useRef<() => void>(() => {});
    const triggerShadowUpdateRef = useRef<(expProgress: number, force?: boolean) => void>(
      () => {}
    );

    const callbacksRef = useRef({
      onProgress,
      onLoaded,
      onError,
      onSelectComponent,
      onCinematicSnapshot,
      onMasterSnapshot,
      onExplosionVerified,
      onExplosionSnapshot,
      onContextStatusChange,
    });
    callbacksRef.current = {
      onProgress,
      onLoaded,
      onError,
      onSelectComponent,
      onCinematicSnapshot,
      onMasterSnapshot,
      onExplosionVerified,
      onExplosionSnapshot,
      onContextStatusChange,
    };
    reducedMotionRef.current = reducedMotion;
    autoRotateRef.current = autoRotate;
    cameraModeRef.current = cameraMode;
    themeRef.current = theme;
    progressRef.current = cinematicProgress;

    const applyMasterTimelinePose = (scrollProgress: number) => {
      const cam = cameraRef.current;
      const mt = masterTimelineRef.current;
      if (!cam || !mt) return;

      const sample = mt.evaluate(scrollProgress);
      const expCtrl = explosionCtrlRef.current;
      if (expCtrl && Math.abs(sample.explosionProgress - lastAppliedExplosionRef.current) > 1e-6) {
        lastAppliedExplosionRef.current = sample.explosionProgress;
        expCtrl.setExplosionProgress(sample.explosionProgress);
        lightingRigRef.current?.updateForExplosion(sample.explosionProgress);
        postProcessingRef.current?.setAOModeForExplosion(sample.explosionProgress);
        triggerShadowUpdateRef.current(sample.explosionProgress);
      }

      const camSnap = mt.cameraController.applyToCamera(cam, sample.cameraProgress);
      if (debugHandleRef.current) {
        debugHandleRef.current.targetMarker.position.set(
          camSnap.target[0],
          camSnap.target[1],
          camSnap.target[2]
        );
      }

      const expSnap = expCtrl?.getSnapshot();
      callbacksRef.current.onCinematicSnapshot?.(camSnap);
      callbacksRef.current.onMasterSnapshot?.({
        scrollProgress: sample.scrollProgress,
        scene: sample.scene,
        cameraProgress: sample.cameraProgress,
        explosionProgress: sample.explosionProgress,
        assemblyState: expSnap?.stateLabel ?? "ASSEMBLED",
        activeGroup: expSnap?.activeGroup ?? "MAIN_ENCLOSURE",
        activeGroupLabel: expSnap?.activeGroupLabel ?? "Assembled",
        cameraPosition: camSnap.position,
        cameraTarget: camSnap.target,
        fov: camSnap.fov,
        enclosureClearanceMm: camSnap.enclosureClearanceMm,
      });
      requestRenderRef.current();
    };

    // Coordinate CINEMATIC vs MANUAL control ownership cleanly
    useEffect(() => {
      const ctrl = controlsRef.current;
      const cin = cinematicCamRef.current;
      if (!ctrl) return;

      if (cameraMode === "CINEMATIC") {
        ctrl.setModeEnabled(false);
        applyMasterTimelinePose(progressRef.current);
      } else {
        const syncedTarget = cin ? cin.getCurrentTarget() : undefined;
        ctrl.setModeEnabled(true, syncedTarget);
        ctrl.setAutoRotate(autoRotateRef.current && !reducedMotionRef.current);
      }
    }, [cameraMode]);

    // Update spline progress when controlled via React prop
    useEffect(() => {
      if (cameraModeRef.current === "CINEMATIC") {
        applyMasterTimelinePose(cinematicProgress);
      }
    }, [cinematicProgress]);

    useEffect(() => {
      if (cameraModeRef.current === "MANUAL") {
        controlsRef.current?.setAutoRotate(autoRotate && !reducedMotion);
      }
    }, [autoRotate, reducedMotion]);

    // Dev-only 3D spline debug gizmo toggle
    useEffect(() => {
      if (process.env.NODE_ENV === "production") return;
      const scene = sceneRef.current;
      const cin = cinematicCamRef.current;
      if (!scene || !cin) return;

      if (debugGizmosVisible && !debugHandleRef.current) {
        const dbg = buildSplineDebugGroup(cin);
        const curTgt = cin.getCurrentTarget();
        dbg.targetMarker.position.copy(curTgt);
        scene.add(dbg.group);
        debugHandleRef.current = dbg;
        requestRenderRef.current();
      } else if (!debugGizmosVisible && debugHandleRef.current) {
        scene.remove(debugHandleRef.current.group);
        debugHandleRef.current.dispose();
        debugHandleRef.current = null;
        requestRenderRef.current();
      }
    }, [debugGizmosVisible]);

    useImperativeHandle(
      ref,
      () => ({
        resetCamera: () => {
          const cam = cameraRef.current;
          const aspect = cam ? cam.aspect : 1;
          controlsRef.current?.resetCamera(
            reducedMotionRef.current,
            computeResponsiveDefaultFov(aspect)
          );
        },
        clearSelection: () => {
          callbacksRef.current.onSelectComponent(null);
          requestRenderRef.current();
        },
        setMasterProgress: (p: number) => {
          progressRef.current = p;
          if (cameraModeRef.current === "CINEMATIC") {
            applyMasterTimelinePose(p);
          }
        },
        setCinematicProgress: (p: number) => {
          progressRef.current = p;
          if (cameraModeRef.current === "CINEMATIC") {
            applyMasterTimelinePose(p);
          }
        },
        setExplosionProgress: (p: number) => {
          lastAppliedExplosionRef.current = p;
          explosionCtrlRef.current?.setExplosionProgress(p);
          lightingRigRef.current?.updateForExplosion(p);
          postProcessingRef.current?.setAOModeForExplosion(p);
          triggerShadowUpdateRef.current(p);
        },
        explodeAssembly: (duration?: number) => {
          explosionCtrlRef.current?.explode({
            duration,
            reducedMotion: reducedMotionRef.current,
          });
        },
        reassembleAssembly: (duration?: number) => {
          explosionCtrlRef.current?.reassemble({
            duration,
            reducedMotion: reducedMotionRef.current,
          });
        },
        resetAssembly: () => {
          lastAppliedExplosionRef.current = 0;
          explosionCtrlRef.current?.resetAssembly();
          lightingRigRef.current?.updateForExplosion(0);
          postProcessingRef.current?.setAOModeForExplosion(0);
        },
      }),
      []
    );

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      if (!isWebGLAvailable()) {
        callbacksRef.current.onError(
          "WebGL is not supported or is disabled in your browser environment."
        );
        return;
      }

      const abortController = new AbortController();
      let disposed = false;
      let rafId: number | null = null;
      let dirty = true;

      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
        });
      } catch {
        callbacksRef.current.onError(
          "Unable to initialize the 3D WebGL context."
        );
        return;
      }

      const profileSpec: KairosGraphicsProfileSpec = detectKairosGraphicsProfile(
        renderer,
        width,
        reducedMotionRef.current
      );
      const targetDpr = profileSpec.pixelRatio;

      renderer.setPixelRatio(targetDpr);
      renderer.setSize(width, height, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.info.autoReset = false;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = true;

      const canvas = renderer.domElement;
      canvas.style.display = "block";
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.outline = "none";
      canvas.tabIndex = 0;
      canvas.setAttribute("role", "application");
      canvas.setAttribute(
        "aria-label",
        "Interactive 3D Kairos Edge Box viewer. In Manual Orbit mode use arrow keys to rotate, plus or minus to zoom, and 0 to reset view."
      );
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      sceneRef.current = scene;

      const initialAspect = width / height;
      const camera = new THREE.PerspectiveCamera(
        computeResponsiveDefaultFov(initialAspect),
        initialAspect,
        KAIROS_CAMERA_DEFAULT.near,
        KAIROS_CAMERA_DEFAULT.far
      );
      camera.position.set(
        KAIROS_CAMERA_DEFAULT.position[0],
        KAIROS_CAMERA_DEFAULT.position[1],
        KAIROS_CAMERA_DEFAULT.position[2]
      );
      cameraRef.current = camera;

      const masterTimeline = new KairosMasterTimeline();
      masterTimelineRef.current = masterTimeline;
      const cinematicCam = masterTimeline.cameraController;
      cinematicCamRef.current = cinematicCam;

      const lightingRig = setupKairosStudioLighting(
        scene,
        renderer,
        profileSpec.shadowMapSize,
        themeRef.current
      );
      lightingRigRef.current = lightingRig;

      const postRig = setupKairosPostProcessing(
        renderer,
        scene,
        camera,
        width,
        height,
        profileSpec,
        themeRef.current
      );
      postProcessingRef.current = postRig;

      let modelRoot: THREE.Group | null = null;
      let modelNodeMap = new Map<string, THREE.Object3D>();
      let explosionCtrl: KairosExplosionController | null = null;
      let loadedStatsSnapshot: KairosLoadStats | null = null;
      let materialEnhancementInfo: {
        upgradedMaterialCount: number;
        proceduralShaderProfiles: string[];
        textureMemoryBytes: number;
      } | null = null;
      const postConfigSnapshot: KairosPostProcessingConfig = postRig.config;
      let assetCacheHit = false;
      let initialAssetLoadMs = 0;
      let shaderWarmupMs = 0;
      let firstFrameMs = 0;
      let firstFrameRecorded = false;
      let shadowUpdatesCount = 0;
      let contextLost = false;
      let contextLossCount = 0;
      let contextRestoredCount = 0;
      const loadStartMs = performance.now();

      const raycaster = new THREE.Raycaster();
      const pointerDownPos = new THREE.Vector2();
      const scratchNdc = new THREE.Vector2();

      const triggerShadowUpdate = (expProgress: number, force = false) => {
        const atExtreme = expProgress <= 1e-4 || expProgress >= 1 - 1e-4;
        const extremeChanged =
          (expProgress <= 1e-4 && lastShadowExplosionRef.current > 1e-4) ||
          (expProgress >= 1 - 1e-4 && lastShadowExplosionRef.current < 1 - 1e-4);
        if (
          force ||
          lastShadowExplosionRef.current < 0 ||
          (atExtreme && extremeChanged) ||
          Math.abs(expProgress - lastShadowExplosionRef.current) >= 0.025
        ) {
          lastShadowExplosionRef.current = expProgress;
          renderer.shadowMap.needsUpdate = true;
          shadowUpdatesCount += 1;
        }
      };
      triggerShadowUpdateRef.current = triggerShadowUpdate;

      const scheduleRender = () => {
        if (disposed || contextLost || document.hidden) return;
        dirty = true;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };
      requestRenderRef.current = scheduleRender;

      const controlsHandle = createKairosControls(
        camera,
        canvas,
        scheduleRender,
        autoRotateRef.current && !reducedMotionRef.current,
        cameraModeRef.current === "MANUAL"
      );
      controlsRef.current = controlsHandle;

      if (cameraModeRef.current === "CINEMATIC") {
        const snap = cinematicCam.applyToCamera(camera, progressRef.current);
        callbacksRef.current.onCinematicSnapshot?.(snap);
      }

      const renderFrame = () => {
        rafId = null;
        if (disposed || contextLost || document.hidden) return;

        const isManual = cameraModeRef.current === "MANUAL";
        const controlsMoving = isManual ? controlsHandle.controls.update() : false;

        if (
          dirty ||
          controlsMoving ||
          (isManual && autoRotateRef.current && !reducedMotionRef.current)
        ) {
          dirty = false;
          renderer.info.reset();
          const t0 = performance.now();
          postRig.render();
          const renderMs = performance.now() - t0;
          if (!firstFrameRecorded && loadedStatsSnapshot) {
            firstFrameRecorded = true;
            firstFrameMs = Math.round((performance.now() - loadStartMs) * 10) / 10;
          }
          if (typeof window !== "undefined" && loadedStatsSnapshot) {
            (
              window as unknown as Record<string, unknown>
            ).__KAIROS_GRAPHICS_TELEMETRY__ = {
              profile: postConfigSnapshot.tier,
              tierSpec: {
                tier: profileSpec.tier,
                tierReason: profileSpec.tierReason,
                gpuRenderer: profileSpec.gpuRenderer,
                isSoftwareRenderer: profileSpec.isSoftwareRenderer,
                reducedMotion: reducedMotionRef.current || profileSpec.reducedMotion,
                shadowMapSize: profileSpec.shadowMapSize,
                msaaSamples: profileSpec.msaaSamples,
                aoEnabled: profileSpec.aoEnabled,
                fxaaEnabled: profileSpec.fxaaEnabled,
              },
              postProcessing: postConfigSnapshot,
              cacheHit: assetCacheHit,
              initialAssetLoadMs: Math.round(initialAssetLoadMs * 10) / 10,
              shaderWarmupMs: Math.round(shaderWarmupMs * 10) / 10,
              firstFrameMs,
              lastFrameRenderMs: Math.round(renderMs * 100) / 100,
              shadowUpdatesCount,
              contextLossCount,
              contextRestoredCount,
              rafActive: rafId !== null,
              drawCalls: renderer.info.render.calls,
              trianglesRendered: renderer.info.render.triangles,
              geometriesInMemory: renderer.info.memory.geometries,
              texturesInMemory: renderer.info.memory.textures,
              shaderPrograms: renderer.info.programs?.length ?? 0,
              materialEnhancement: materialEnhancementInfo,
              stats: loadedStatsSnapshot,
            };
          }
        }

        if (
          rafId === null &&
          !document.hidden &&
          isManual &&
          (controlsMoving || (autoRotateRef.current && !reducedMotionRef.current))
        ) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      const resizeObserver = new ResizeObserver((entries) => {
        if (disposed || contextLost) return;
        for (const entry of entries) {
          const w = Math.max(Math.round(entry.contentRect.width), 1);
          const h = Math.max(Math.round(entry.contentRect.height), 1);
          const aspect = w / h;
          camera.aspect = aspect;
          if (cameraModeRef.current === "CINEMATIC") {
            const snap = cinematicCam.applyToCamera(camera, progressRef.current);
            callbacksRef.current.onCinematicSnapshot?.(snap);
          } else {
            camera.fov = computeResponsiveDefaultFov(aspect);
            camera.updateProjectionMatrix();
          }
          const nextDpr = Math.min(window.devicePixelRatio || 1, profileSpec.dprMax);
          renderer.setPixelRatio(nextDpr);
          renderer.setSize(w, h, false);
          postRig.setSize(w, h, nextDpr);
          scheduleRender();
        }
      });
      resizeObserver.observe(container);

      const handlePointerDown = (e: PointerEvent) => {
        pointerDownPos.set(e.clientX, e.clientY);
      };

      const handlePointerUp = (e: PointerEvent) => {
        if (!modelRoot || modelNodeMap.size === 0) return;
        const moved = Math.hypot(
          e.clientX - pointerDownPos.x,
          e.clientY - pointerDownPos.y
        );
        if (moved > 5) return;

        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        scratchNdc.set(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        raycaster.setFromCamera(scratchNdc, camera);
        const hits = raycaster.intersectObjects(modelRoot.children, true);
        if (hits.length === 0) {
          callbacksRef.current.onSelectComponent(null);
          return;
        }
        const hitObj = hits[0].object;
        const name = resolveKairosComponentName(hitObj, modelNodeMap);
        if (!name) {
          callbacksRef.current.onSelectComponent(null);
          return;
        }
        const targetNode = modelNodeMap.get(name)!;
        const matNames = new Set<string>();
        let tris = 0;
        targetNode.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const g = child.geometry;
            tris += g.index
              ? Math.floor(g.index.count / 3)
              : Math.floor((g.attributes.position?.count ?? 0) / 3);
            const ms = Array.isArray(child.material)
              ? child.material
              : [child.material];
            for (const m of ms) {
              if (m?.name) matNames.add(m.name);
            }
          }
        });
        callbacksRef.current.onSelectComponent({
          name,
          materials: Array.from(matNames),
          triangles: tris,
        });
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (cameraModeRef.current !== "MANUAL") return;
        const stepAngle = 0.14;
        switch (e.key) {
          case "ArrowLeft":
            e.preventDefault();
            controlsHandle.nudgeOrbit(stepAngle, 0);
            break;
          case "ArrowRight":
            e.preventDefault();
            controlsHandle.nudgeOrbit(-stepAngle, 0);
            break;
          case "ArrowUp":
            e.preventDefault();
            controlsHandle.nudgeOrbit(0, -stepAngle * 0.75);
            break;
          case "ArrowDown":
            e.preventDefault();
            controlsHandle.nudgeOrbit(0, stepAngle * 0.75);
            break;
          case "+":
          case "=":
            e.preventDefault();
            controlsHandle.nudgeOrbit(0, 0, 0.9);
            break;
          case "-":
          case "_":
            e.preventDefault();
            controlsHandle.nudgeOrbit(0, 0, 1.1);
            break;
          case "0":
            e.preventDefault();
            controlsHandle.resetCamera(
              reducedMotionRef.current,
              computeResponsiveDefaultFov(camera.aspect)
            );
            break;
        }
      };

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        contextLost = true;
        contextLossCount += 1;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        controlsHandle.setAutoRotate(false);
        callbacksRef.current.onContextStatusChange?.("lost");
      };

      const handleContextRestored = () => {
        contextLost = false;
        contextRestoredCount += 1;
        controlsHandle.setAutoRotate(
          cameraModeRef.current === "MANUAL" &&
            autoRotateRef.current &&
            !reducedMotionRef.current
        );
        triggerShadowUpdate(lastAppliedExplosionRef.current, true);
        callbacksRef.current.onContextStatusChange?.("restored");
        scheduleRender();
      };

      const handleVisibilityChange = () => {
        if (document.hidden) {
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        } else {
          scheduleRender();
        }
      };

      const handleOrientationChange = () => {
        scheduleRender();
      };

      canvas.addEventListener("pointerdown", handlePointerDown);
      canvas.addEventListener("pointerup", handlePointerUp);
      canvas.addEventListener("keydown", handleKeyDown);
      canvas.addEventListener("webglcontextlost", handleContextLost);
      canvas.addEventListener("webglcontextrestored", handleContextRestored);
      document.addEventListener("visibilitychange", handleVisibilityChange);
      window.addEventListener("orientationchange", handleOrientationChange);

      Promise.all([
        loadKairosModel(
          (pct) => {
            if (!disposed) callbacksRef.current.onProgress(pct);
          },
          abortController.signal
        ),
        loadKairosAnimationManifest(abortController.signal),
      ])
        .then(([asset, manifest]) => {
          if (disposed) {
            disposeKairosModel(asset.root);
            return;
          }
          modelRoot = asset.root;
          modelNodeMap = asset.nodeMap;
          loadedStatsSnapshot = asset.stats;
          materialEnhancementInfo = asset.materialSummary;
          assetCacheHit = asset.cacheHit;
          initialAssetLoadMs = performance.now() - loadStartMs;
          scene.add(asset.root);

          explosionCtrl = new KairosExplosionController(
            manifest,
            asset.nodeMap,
            () => {
              triggerShadowUpdate(explosionCtrl?.getExplosionProgress() ?? 0);
              scheduleRender();
            },
            (snap) => {
              callbacksRef.current.onExplosionSnapshot?.(snap);
            }
          );
          explosionCtrlRef.current = explosionCtrl;
          callbacksRef.current.onExplosionVerified?.(
            explosionCtrl.getVerification()
          );
          callbacksRef.current.onExplosionSnapshot?.(explosionCtrl.getSnapshot());

          if (cameraModeRef.current === "CINEMATIC") {
            applyMasterTimelinePose(progressRef.current);
          }

          triggerShadowUpdate(lastAppliedExplosionRef.current >= 0 ? lastAppliedExplosionRef.current : 0, true);

          // Pre-reveal warm-up frame: compiles active post-processing & material shaders before hiding loading state
          const warmStart = performance.now();
          if (!contextLost) {
            renderer.info.reset();
            postRig.render();
          }
          shaderWarmupMs = performance.now() - warmStart;
          firstFrameRecorded = true;
          firstFrameMs = Math.round((performance.now() - loadStartMs) * 10) / 10;

          callbacksRef.current.onContextStatusChange?.("active");
          callbacksRef.current.onLoaded(asset.stats);
          scheduleRender();
        })
        .catch((err: unknown) => {
          if (disposed) return;
          if (err instanceof DOMException && err.name === "AbortError") return;
          const message =
            err instanceof Error
              ? err.message
              : "Failed to load Kairos Edge Box 3D asset.";
          callbacksRef.current.onError(message);
        });

      scheduleRender();

      return () => {
        disposed = true;
        abortController.abort();
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        resizeObserver.disconnect();
        canvas.removeEventListener("pointerdown", handlePointerDown);
        canvas.removeEventListener("pointerup", handlePointerUp);
        canvas.removeEventListener("keydown", handleKeyDown);
        canvas.removeEventListener("webglcontextlost", handleContextLost);
        canvas.removeEventListener("webglcontextrestored", handleContextRestored);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        window.removeEventListener("orientationchange", handleOrientationChange);
        if (explosionCtrl) {
          explosionCtrl.dispose();
          explosionCtrl = null;
        }
        explosionCtrlRef.current = null;
        controlsHandle.dispose();
        controlsRef.current = null;
        if (debugHandleRef.current) {
          scene.remove(debugHandleRef.current.group);
          debugHandleRef.current.dispose();
          debugHandleRef.current = null;
        }
        if (modelRoot) {
          scene.remove(modelRoot);
          disposeKairosModel(modelRoot);
          modelRoot = null;
        }
        postRig.dispose();
        postProcessingRef.current = null;
        lightingRig.dispose();
        lightingRigRef.current = null;
        renderer.dispose();
        sceneRef.current = null;
        cameraRef.current = null;
        cinematicCamRef.current = null;
        masterTimelineRef.current = null;
        if (canvas.parentElement === container) {
          container.removeChild(canvas);
        }
      };
    }, []);

    return (
      <div
        ref={containerRef}
        {...(cameraMode === "MANUAL" ? { "data-lenis-prevent": "" } : {})}
        className={`w-full h-full select-none ${
          cameraMode === "MANUAL"
            ? "touch-none cursor-grab active:cursor-grabbing"
            : "touch-pan-y cursor-default"
        }`}
      />
    );
  }
);
