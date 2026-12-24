import gsap from "gsap";
import * as THREE from "three";
import {
  KAIROS_EXPECTED_NODE_COUNT,
  KAIROS_EXPECTED_NODE_NAMES,
} from "@/components/kairos-3d/kairos-model-config";

export const KAIROS_MANIFEST_PATH = "/models/kairos/kairos_animation_manifest.json";

export type KairosAssemblyStateLabel = "ASSEMBLED" | "PARTIAL" | "EXPLODED";

export interface KairosManifestTiming {
  startProgress: number;
  endProgress: number;
  easing: "cubicInOut" | "linear";
}

export interface KairosManifestBlenderPose {
  locationM: [number, number, number];
  rotationEulerRad: [number, number, number];
  scale: [number, number, number];
  offsetMm?: [number, number, number];
}

export interface KairosManifestGltfPose {
  position: [number, number, number];
  quaternion: [number, number, number, number];
  scale: [number, number, number];
}

export interface KairosManifestComponent {
  name: string;
  group: string;
  order: number;
  animationIndex: number;
  timing: KairosManifestTiming;
  blenderZUp: {
    assembled: KairosManifestBlenderPose;
    exploded: KairosManifestBlenderPose;
  };
  gltfYUp: {
    assembled: KairosManifestGltfPose;
    exploded: KairosManifestGltfPose;
  };
  glbVerification: {
    positionErrorMm: number;
    rotationErrorDeg: number;
    scaleError: number;
    withinTolerance: boolean;
  };
}

export interface KairosManifestGroup {
  order: number;
  group: string;
  label: string;
  startProgress: number;
  endProgress: number;
  easing: string;
  objectCount: number;
  objects: string[];
}

export interface KairosAnimationManifest {
  schemaVersion: string;
  product: string;
  sourceBlend: string;
  sourceGlb: string;
  units: string;
  blenderUnitScaleLength: number;
  nodeCount: number;
  tolerances: {
    maxPositionErrorMm: number;
    maxRotationErrorDeg: number;
    maxScaleError: number;
    observedMaxPositionErrorMm: number;
    observedMaxRotationErrorDeg: number;
    observedMaxScaleError: number;
    all89WithinTolerance: boolean;
  };
  sequenceGroups: KairosManifestGroup[];
  components: KairosManifestComponent[];
}

export interface KairosComponentRegistryEntry {
  name: string;
  group: string;
  groupLabel: string;
  order: number;
  object: THREE.Object3D;
  startProgress: number;
  endProgress: number;
  easing: "cubicInOut" | "linear";
  assembledPosition: THREE.Vector3;
  assembledQuaternion: THREE.Quaternion;
  assembledScale: THREE.Vector3;
  explodedPosition: THREE.Vector3;
  explodedQuaternion: THREE.Quaternion;
  explodedScale: THREE.Vector3;
  rotationDiffers: boolean;
  scaleDiffers: boolean;
  glbPositionErrorMm: number;
  glbRotationErrorDeg: number;
  glbScaleError: number;
}

export interface KairosExplosionVerification {
  registeredCount: number;
  expectedCount: number;
  missingNodes: string[];
  extraNodes: string[];
  allowedIntentionalExtras: string[];
  unexpectedExtras: string[];
  duplicateNames: string[];
  maxGlbPositionErrorMm: number;
  maxGlbRotationErrorDeg: number;
  maxGlbScaleError: number;
  failedNodes: Array<{
    name: string;
    positionErrorMm: number;
    rotationErrorDeg: number;
    scaleError: number;
  }>;
  passed: boolean;
}

/**
 * Explicit allowlist of intentional non-animated structural child meshes.
 * Maps mesh name -> required parent node name.
 */
const ALLOWED_NON_ANIMATED_CHILDREN: Readonly<Record<string, string>> = {
  KAIROS_P2_CABLE_SUPPORTS: "KAIROS_MAIN_ENCLOSURE",
};

export interface KairosExplosionSnapshot {
  progress: number;
  stateLabel: KairosAssemblyStateLabel;
  activeGroup: string;
  activeGroupLabel: string;
  animatedNodeCount: number;
  missingNodeCount: number;
  totalNodeCount: number;
}

// Reusable scratch math objects for zero-allocation coordinate conversion helpers
const _convEuler = new THREE.Euler();
const _convQuat = new THREE.Quaternion();

/**
 * Converts a Blender Z-up position vector (metres) to glTF Y-up:
 *   glTF (x, y, z) = Blender (x, z, -y).
 */
export function blenderToGltfPosition(
  pos: readonly [number, number, number],
  target = new THREE.Vector3()
): THREE.Vector3 {
  return target.set(pos[0], pos[2], -pos[1]);
}

/**
 * Converts a Blender Z-up XYZ Euler angle triplet (radians) into a glTF Y-up
 * unit quaternion via conjugation by the axis-change rotation Rx(-90 deg):
 *   q_glTF = (q_x, q_z, -q_y, q_w).
 */
export function blenderEulerToGltfQuaternion(
  eulerRad: readonly [number, number, number],
  target = new THREE.Quaternion()
): THREE.Quaternion {
  _convEuler.set(eulerRad[0], eulerRad[1], eulerRad[2], "XYZ");
  _convQuat.setFromEuler(_convEuler).normalize();
  return target.set(_convQuat.x, _convQuat.z, -_convQuat.y, _convQuat.w).normalize();
}

/**
 * Converts a Blender Z-up local scale vector to glTF Y-up axes: (sx, sz, sy).
 */
export function blenderToGltfScale(
  scale: readonly [number, number, number],
  target = new THREE.Vector3()
): THREE.Vector3 {
  return target.set(scale[0], scale[2], scale[1]);
}

function cubicInOut(u: number): number {
  const x = Math.max(0, Math.min(1, u));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function quaternionAngleDeg(a: THREE.Quaternion, b: THREE.Quaternion): number {
  const dot = Math.min(1, Math.max(-1, Math.abs(a.dot(b))));
  return THREE.MathUtils.radToDeg(2 * Math.acos(dot));
}

let cachedManifestPromise: Promise<KairosAnimationManifest> | null = null;

export async function loadKairosAnimationManifest(
  signal?: AbortSignal
): Promise<KairosAnimationManifest> {
  if (!cachedManifestPromise) {
    cachedManifestPromise = fetch(KAIROS_MANIFEST_PATH, {
      cache: "force-cache",
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(
            `Failed to load Kairos animation manifest (${response.status} ${response.statusText}).`
          );
        }
        const manifest = (await response.json()) as KairosAnimationManifest;
        if (!manifest || !Array.isArray(manifest.components) || manifest.components.length !== 89) {
          throw new Error(
            "Invalid Kairos animation manifest: expected exactly 89 component entries."
          );
        }
        return manifest;
      })
      .catch((err) => {
        // Reset failed promise so future retries can re-fetch
        cachedManifestPromise = null;
        throw err;
      });
  }

  const manifest = await cachedManifestPromise;
  if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }
  return manifest;
}

/**
 * Non-destructive 89-component exploded assembly controller for Kairos Edge Box.
 * Stores immutable absolute assembled and exploded poses and performs zero-allocation
 * interpolation on demand without merging nodes or spawning competing RAF loops.
 */
export class KairosExplosionController {
  private readonly entries: KairosComponentRegistryEntry[] = [];
  private readonly entryMap = new Map<string, KairosComponentRegistryEntry>();
  private readonly groupLabels = new Map<string, string>();
  private readonly verification: KairosExplosionVerification;

  private readonly requestRender: () => void;
  private readonly onSnapshotChange?: (snapshot: KairosExplosionSnapshot) => void;

  // Pre-allocated scratch transforms reused across all frames (zero GC churn)
  private readonly scratchPos = new THREE.Vector3();
  private readonly scratchQuat = new THREE.Quaternion();
  private readonly scratchScale = new THREE.Vector3();

  private currentProgress = 0;
  private activeTween: gsap.core.Tween | null = null;
  private disposed = false;

  constructor(
    manifest: KairosAnimationManifest,
    nodeMap: Map<string, THREE.Object3D>,
    requestRender: () => void,
    onSnapshotChange?: (snapshot: KairosExplosionSnapshot) => void
  ) {
    this.requestRender = requestRender;
    this.onSnapshotChange = onSnapshotChange;

    for (const grp of manifest.sequenceGroups) {
      this.groupLabels.set(grp.group, grp.label);
    }

    const expectedSet = new Set(KAIROS_EXPECTED_NODE_NAMES);
    const seenNames = new Set<string>();
    const duplicateNames: string[] = [];
    const failedNodes: KairosExplosionVerification["failedNodes"] = [];

    let maxPosErrMm = 0;
    let maxRotErrDeg = 0;
    let maxScaleErr = 0;

    const sortedComponents = [...manifest.components].sort(
      (a, b) => a.animationIndex - b.animationIndex
    );

    for (const comp of sortedComponents) {
      if (seenNames.has(comp.name)) {
        duplicateNames.push(comp.name);
        continue;
      }
      seenNames.add(comp.name);

      const obj = nodeMap.get(comp.name);
      if (!obj) {
        continue;
      }

      // Convert authoritative Blender Z-up transforms into glTF Y-up at runtime
      const asmPos = blenderToGltfPosition(comp.blenderZUp.assembled.locationM);
      const asmQuat = blenderEulerToGltfQuaternion(
        comp.blenderZUp.assembled.rotationEulerRad
      );
      const asmScale = blenderToGltfScale(comp.blenderZUp.assembled.scale);

      const expPos = blenderToGltfPosition(comp.blenderZUp.exploded.locationM);
      const expQuat = blenderEulerToGltfQuaternion(
        comp.blenderZUp.exploded.rotationEulerRad
      );
      const expScale = blenderToGltfScale(comp.blenderZUp.exploded.scale);

      // Verify converted assembled transform directly against the imported Three.js GLB node
      const posErrMm = asmPos.distanceTo(obj.position) * 1000;
      const rotErrDeg = quaternionAngleDeg(asmQuat, obj.quaternion);
      const scaleErr = Math.max(
        Math.abs(asmScale.x - obj.scale.x),
        Math.abs(asmScale.y - obj.scale.y),
        Math.abs(asmScale.z - obj.scale.z)
      );

      maxPosErrMm = Math.max(maxPosErrMm, posErrMm);
      maxRotErrDeg = Math.max(maxRotErrDeg, rotErrDeg);
      maxScaleErr = Math.max(maxScaleErr, scaleErr);

      if (posErrMm > 0.1 || rotErrDeg > 0.1 || scaleErr > 1e-4) {
        failedNodes.push({
          name: comp.name,
          positionErrorMm: posErrMm,
          rotationErrorDeg: rotErrDeg,
          scaleError: scaleErr,
        });
      }

      const rotationDiffers = quaternionAngleDeg(asmQuat, expQuat) > 1e-4;
      const scaleDiffers =
        Math.max(
          Math.abs(asmScale.x - expScale.x),
          Math.abs(asmScale.y - expScale.y),
          Math.abs(asmScale.z - expScale.z)
        ) > 1e-5;

      const entry: KairosComponentRegistryEntry = {
        name: comp.name,
        group: comp.group,
        groupLabel: this.groupLabels.get(comp.group) ?? comp.group,
        order: comp.order,
        object: obj,
        startProgress: comp.timing.startProgress,
        endProgress: comp.timing.endProgress,
        easing: comp.timing.easing,
        assembledPosition: asmPos,
        assembledQuaternion: asmQuat,
        assembledScale: asmScale,
        explodedPosition: expPos,
        explodedQuaternion: expQuat,
        explodedScale: expScale,
        rotationDiffers,
        scaleDiffers,
        glbPositionErrorMm: posErrMm,
        glbRotationErrorDeg: rotErrDeg,
        glbScaleError: scaleErr,
      };

      this.entries.push(entry);
      this.entryMap.set(comp.name, entry);
    }

    const missingNodes = KAIROS_EXPECTED_NODE_NAMES.filter(
      (name) => !this.entryMap.has(name)
    );
    const allowedIntentionalExtras: string[] = [];
    const unexpectedExtras: string[] = [];
    for (const [name, obj] of nodeMap.entries()) {
      if (expectedSet.has(name)) continue;
      const requiredParent = ALLOWED_NON_ANIMATED_CHILDREN[name];
      if (requiredParent && obj.parent?.name === requiredParent) {
        allowedIntentionalExtras.push(name);
      } else {
        unexpectedExtras.push(name);
      }
    }
    const extraNodes = unexpectedExtras;

    const passed =
      this.entries.length === KAIROS_EXPECTED_NODE_COUNT &&
      missingNodes.length === 0 &&
      unexpectedExtras.length === 0 &&
      duplicateNames.length === 0 &&
      failedNodes.length === 0;

    this.verification = {
      registeredCount: this.entries.length,
      expectedCount: KAIROS_EXPECTED_NODE_COUNT,
      missingNodes,
      extraNodes,
      allowedIntentionalExtras,
      unexpectedExtras,
      duplicateNames,
      maxGlbPositionErrorMm: maxPosErrMm,
      maxGlbRotationErrorDeg: maxRotErrDeg,
      maxGlbScaleError: maxScaleErr,
      failedNodes,
      passed,
    };

    if (!passed) {
      throw new Error(
        `KairosExplosionController verification failed: registered=${this.entries.length}/89, missing=${missingNodes.length}, transformFailures=${failedNodes.length}, allowedIntentionalExtras=${allowedIntentionalExtras.length}, unexpectedExtras=${unexpectedExtras.length}`
      );
    }
  }

  public getVerification(): KairosExplosionVerification {
    return this.verification;
  }

  public getRegistryEntries(): readonly KairosComponentRegistryEntry[] {
    return this.entries;
  }

  public getExplosionProgress(): number {
    return this.currentProgress;
  }

  public getSnapshot(): KairosExplosionSnapshot {
    const t = this.currentProgress;
    const stateLabel: KairosAssemblyStateLabel =
      t <= 1e-4 ? "ASSEMBLED" : t >= 1 - 1e-4 ? "EXPLODED" : "PARTIAL";

    let activeGroup = "MAIN_ENCLOSURE";
    let activeGroupLabel = "Assembled";
    let animatedNodeCount = 0;

    if (stateLabel === "EXPLODED") {
      activeGroup = "RUBBER_FEET";
      activeGroupLabel = "Fully Exploded (89 Nodes)";
      animatedNodeCount = this.entries.length - 1; // All movable parts except anchor
    } else if (stateLabel === "PARTIAL") {
      let bestMidDist = Infinity;
      for (const entry of this.entries) {
        if (entry.order === 0) continue;
        if (t >= entry.startProgress && t <= entry.endProgress) {
          animatedNodeCount += 1;
          const mid = 0.5 * (entry.startProgress + entry.endProgress);
          const dist = Math.abs(t - mid);
          if (dist < bestMidDist) {
            bestMidDist = dist;
            activeGroup = entry.group;
            activeGroupLabel = entry.groupLabel;
          }
        }
      }
      if (animatedNodeCount === 0) {
        activeGroup = "STAGED";
        activeGroupLabel = "Staged Transition";
      }
    }

    return {
      progress: t,
      stateLabel,
      activeGroup,
      activeGroupLabel,
      animatedNodeCount,
      missingNodeCount: this.verification.missingNodes.length,
      totalNodeCount: this.entries.length,
    };
  }

  private cancelTween(): void {
    if (this.activeTween) {
      this.activeTween.kill();
      this.activeTween = null;
    }
  }

  /**
   * Non-destructively sets the explosion state in [0, 1] by interpolating directly
   * between immutable assembled and exploded transforms using group timing windows.
   */
  public setExplosionProgress(progress: number): void {
    if (this.disposed) return;
    const t = Math.max(0, Math.min(1, progress));
    this.currentProgress = t;

    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      const obj = entry.object;

      if (t <= 1e-6 || entry.order === 0) {
        obj.position.copy(entry.assembledPosition);
        obj.quaternion.copy(entry.assembledQuaternion);
        if (entry.scaleDiffers) {
          obj.scale.copy(entry.assembledScale);
        }
        continue;
      }

      if (t >= 1 - 1e-6) {
        obj.position.copy(entry.explodedPosition);
        obj.quaternion.copy(entry.explodedQuaternion);
        if (entry.scaleDiffers) {
          obj.scale.copy(entry.explodedScale);
        }
        continue;
      }

      const span = Math.max(entry.endProgress - entry.startProgress, 1e-6);
      const raw = (t - entry.startProgress) / span;
      if (raw <= 0) {
        obj.position.copy(entry.assembledPosition);
        obj.quaternion.copy(entry.assembledQuaternion);
        if (entry.scaleDiffers) {
          obj.scale.copy(entry.assembledScale);
        }
        continue;
      }

      const u =
        raw >= 1
          ? 1
          : entry.easing === "linear"
            ? raw
            : cubicInOut(raw);

      this.scratchPos.lerpVectors(entry.assembledPosition, entry.explodedPosition, u);
      obj.position.copy(this.scratchPos);

      if (entry.rotationDiffers) {
        this.scratchQuat.slerpQuaternions(
          entry.assembledQuaternion,
          entry.explodedQuaternion,
          u
        );
        obj.quaternion.copy(this.scratchQuat);
      } else {
        obj.quaternion.copy(entry.assembledQuaternion);
      }

      if (entry.scaleDiffers) {
        this.scratchScale.lerpVectors(entry.assembledScale, entry.explodedScale, u);
        obj.scale.copy(this.scratchScale);
      }
    }

    this.onSnapshotChange?.(this.getSnapshot());
    this.requestRender();
  }

  public explode(options?: { duration?: number; reducedMotion?: boolean }): void {
    this.animateTo(1, options);
  }

  public reassemble(options?: { duration?: number; reducedMotion?: boolean }): void {
    this.animateTo(0, options);
  }

  public resetAssembly(): void {
    this.cancelTween();
    this.setExplosionProgress(0);
  }

  private animateTo(
    targetProgress: number,
    options?: { duration?: number; reducedMotion?: boolean }
  ): void {
    if (this.disposed) return;
    this.cancelTween();

    const clamped = Math.max(0, Math.min(1, targetProgress));
    if (options?.reducedMotion || Math.abs(this.currentProgress - clamped) < 1e-4) {
      this.setExplosionProgress(clamped);
      return;
    }

    const proxy = { value: this.currentProgress };
    this.activeTween = gsap.to(proxy, {
      value: clamped,
      duration: options?.duration ?? 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        this.setExplosionProgress(proxy.value);
      },
      onComplete: () => {
        this.activeTween = null;
        this.setExplosionProgress(clamped);
      },
    });
  }

  public dispose(): void {
    this.disposed = true;
    this.cancelTween();
  }
}

