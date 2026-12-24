import gsap from "gsap";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { KAIROS_CAMERA_DEFAULT } from "./kairos-model-config";

export interface KairosControlsHandle {
  controls: OrbitControls;
  resetCamera: (reducedMotion: boolean, defaultFov?: number) => void;
  setAutoRotate: (enabled: boolean) => void;
  setModeEnabled: (enabled: boolean, syncedTarget?: THREE.Vector3) => void;
  nudgeOrbit: (azimuthDelta: number, polarDelta: number, dollyScale?: number) => void;
  cancelTween: () => void;
  dispose: () => void;
}

/**
 * Sets up damped OrbitControls and GSAP smooth camera reset
 * coordinated cleanly with Stage 6B CINEMATIC vs MANUAL camera modes.
 */
export function createKairosControls(
  camera: THREE.PerspectiveCamera,
  domElement: HTMLElement,
  requestRender: () => void,
  initialAutoRotate: boolean,
  initiallyEnabled = true
): KairosControlsHandle {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = initiallyEnabled;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = initiallyEnabled;
  controls.enabled = initiallyEnabled;
  controls.zoomSpeed = 0.8;
  controls.rotateSpeed = 0.72;
  controls.minDistance = KAIROS_CAMERA_DEFAULT.minDistance;
  controls.maxDistance = KAIROS_CAMERA_DEFAULT.maxDistance;
  controls.minPolarAngle = KAIROS_CAMERA_DEFAULT.minPolarAngle;
  controls.maxPolarAngle = KAIROS_CAMERA_DEFAULT.maxPolarAngle;
  controls.autoRotate = initiallyEnabled && initialAutoRotate;
  controls.autoRotateSpeed = 1.1;

  controls.target.set(
    KAIROS_CAMERA_DEFAULT.target[0],
    KAIROS_CAMERA_DEFAULT.target[1],
    KAIROS_CAMERA_DEFAULT.target[2]
  );
  if (initiallyEnabled) {
    controls.update();
  }

  let activeTimeline: gsap.core.Timeline | null = null;

  const cancelTween = () => {
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
      if (controls.enabled) {
        controls.enableDamping = true;
      }
    }
  };

  const handleStart = () => {
    cancelTween();
    requestRender();
  };

  const handleChange = () => {
    requestRender();
  };

  controls.addEventListener("start", handleStart);
  controls.addEventListener("change", handleChange);

  const resetCamera = (reducedMotion: boolean, defaultFov?: number) => {
    cancelTween();
    const [px, py, pz] = KAIROS_CAMERA_DEFAULT.position;
    const [tx, ty, tz] = KAIROS_CAMERA_DEFAULT.target;
    const targetFov = defaultFov ?? KAIROS_CAMERA_DEFAULT.fov;

    if (reducedMotion) {
      camera.position.set(px, py, pz);
      controls.target.set(tx, ty, tz);
      if (Math.abs(camera.fov - targetFov) > 1e-3) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
      controls.update();
      requestRender();
      return;
    }

    // Temporarily disable damping so OrbitControls does not fight GSAP easing
    controls.enableDamping = false;

    activeTimeline = gsap.timeline({
      onUpdate: () => {
        camera.updateProjectionMatrix();
        controls.update();
        requestRender();
      },
      onComplete: () => {
        activeTimeline = null;
        controls.enableDamping = controls.enabled;
        camera.updateProjectionMatrix();
        controls.update();
        requestRender();
      },
    });

    activeTimeline.to(
      camera.position,
      {
        x: px,
        y: py,
        z: pz,
        duration: 0.75,
        ease: "power3.out",
      },
      0
    );

    activeTimeline.to(
      controls.target,
      {
        x: tx,
        y: ty,
        z: tz,
        duration: 0.75,
        ease: "power3.out",
      },
      0
    );

    activeTimeline.to(
      camera,
      {
        fov: targetFov,
        duration: 0.75,
        ease: "power3.out",
      },
      0
    );
  };

  const setAutoRotate = (enabled: boolean) => {
    controls.autoRotate = controls.enabled && enabled;
    requestRender();
  };

  const setModeEnabled = (enabled: boolean, syncedTarget?: THREE.Vector3) => {
    cancelTween();
    controls.enabled = enabled;
    controls.enableZoom = enabled;
    controls.enableDamping = enabled;
    if (!enabled) {
      controls.autoRotate = false;
    }
    if (enabled && syncedTarget) {
      controls.target.copy(syncedTarget);
      controls.update();
    }
    requestRender();
  };

  const scratchOffset = new THREE.Vector3();
  const scratchSpherical = new THREE.Spherical();

  const nudgeOrbit = (
    azimuthDelta: number,
    polarDelta: number,
    dollyScale = 1
  ) => {
    if (!controls.enabled) return;
    cancelTween();
    scratchOffset.copy(camera.position).sub(controls.target);
    scratchSpherical.setFromVector3(scratchOffset);
    scratchSpherical.theta += azimuthDelta;
    scratchSpherical.phi = THREE.MathUtils.clamp(
      scratchSpherical.phi + polarDelta,
      controls.minPolarAngle,
      controls.maxPolarAngle
    );
    scratchSpherical.radius = THREE.MathUtils.clamp(
      scratchSpherical.radius * dollyScale,
      controls.minDistance,
      controls.maxDistance
    );
    scratchOffset.setFromSpherical(scratchSpherical);
    camera.position.copy(controls.target).add(scratchOffset);
    controls.update();
    requestRender();
  };

  const dispose = () => {
    cancelTween();
    controls.removeEventListener("start", handleStart);
    controls.removeEventListener("change", handleChange);
    controls.dispose();
  };

  return {
    controls,
    resetCamera,
    setAutoRotate,
    setModeEnabled,
    nudgeOrbit,
    cancelTween,
    dispose,
  };
}
