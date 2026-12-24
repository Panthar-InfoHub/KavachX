import * as THREE from "three";
import {
  KairosCinematicCamera,
  type KairosCameraWaypoint,
  type KairosShotMeta,
} from "./cinematic-camera";

export type KairosMasterSceneId =
  | "SCENE_01"
  | "SCENE_02"
  | "SCENE_03"
  | "SCENE_04"
  | "SCENE_05"
  | "SCENE_06";

export interface KairosMasterSceneMeta extends KairosShotMeta {
  id: KairosMasterSceneId;
  shortLabel: string;
  explosionMode: "ASSEMBLED" | "DISASSEMBLE" | "EXPLODED" | "REASSEMBLE";
}

export interface KairosMasterTimelineSample {
  scrollProgress: number;
  scene: KairosMasterSceneMeta;
  cameraProgress: number;
  explosionProgress: number;
}

/**
 * Six-act Stage 6D storyboard mapping master scroll progress [0, 1] across
 * coordinated camera choreography and 89-component hardware disassembly/reassembly.
 */
export const KAIROS_MASTER_SCENES: readonly KairosMasterSceneMeta[] = [
  {
    id: "SCENE_01",
    code: "01",
    title: "Hero Reveal",
    shortLabel: "Hero",
    subtitle: "Distant three-quarter silhouette gliding in to reveal front and top surfaces.",
    startProgress: 0.0,
    endProgress: 0.15,
    explosionMode: "ASSEMBLED",
  },
  {
    id: "SCENE_02",
    code: "02",
    title: "Exterior Inspection",
    shortLabel: "Exterior",
    subtitle: "Continuous orbital sweep across front bezel, side cooling louvers, and rear I/O ports.",
    startProgress: 0.15,
    endProgress: 0.3,
    explosionMode: "ASSEMBLED",
  },
  {
    id: "SCENE_03",
    code: "03",
    title: "Cinematic Disassembly",
    shortLabel: "Disassemble",
    subtitle: "Camera pulls back into balanced three-quarter framing as all 89 CAD nodes separate in sequence.",
    startProgress: 0.3,
    endProgress: 0.55,
    explosionMode: "DISASSEMBLE",
  },
  {
    id: "SCENE_04",
    code: "04",
    title: "Internal Macro Exploration",
    shortLabel: "Macro",
    subtitle: "Collision-free close inspection of separated PCB, heatsink assembly, and rear I/O hardware.",
    startProgress: 0.55,
    endProgress: 0.75,
    explosionMode: "EXPLODED",
  },
  {
    id: "SCENE_05",
    code: "05",
    title: "Reassembly",
    shortLabel: "Reassemble",
    subtitle: "Wide three-quarter glide synchronized as every subsystem returns cleanly to flush seating.",
    startProgress: 0.75,
    endProgress: 0.9,
    explosionMode: "REASSEMBLE",
  },
  {
    id: "SCENE_06",
    code: "06",
    title: "Final Hero",
    shortLabel: "Final Hero",
    subtitle: "Controlled final pull-back framing the complete reassembled enclosure.",
    startProgress: 0.9,
    endProgress: 1.0,
    explosionMode: "ASSEMBLED",
  },
] as const;

/**
 * Unified spline waypoints aligned strictly to Scene 01–06 boundaries.
 * Stays cleanly outside both the assembled 120×55×120 mm enclosure and the
 * 120×220×224 mm exploded envelope without crossing separated parts in Scene 04.
 */
export const KAIROS_MASTER_CAMERA_WAYPOINTS: readonly KairosCameraWaypoint[] = [
  // SCENE 01 — HERO REVEAL (0.00 – 0.15, explosion = 0)
  {
    progress: 0.0,
    shotId: "SCENE_01",
    position: [0.275, 0.178, 0.295],
    target: [0.0, 0.018, 0.0],
    fov: 32,
  },
  {
    progress: 0.08,
    shotId: "SCENE_01",
    position: [0.205, 0.135, 0.225],
    target: [0.0, 0.018, 0.0],
    fov: 35,
  },
  {
    progress: 0.15,
    shotId: "SCENE_01",
    position: [0.155, 0.105, 0.172],
    target: [0.0, 0.019, 0.0],
    fov: 37,
  },

  // SCENE 02 — EXTERIOR INSPECTION (0.15 – 0.30, explosion = 0)
  {
    progress: 0.185,
    shotId: "SCENE_02",
    position: [0.01, 0.058, 0.195],
    target: [0.0, 0.018, 0.012],
    fov: 37,
  },
  {
    progress: 0.22,
    shotId: "SCENE_02",
    position: [-0.195, 0.054, 0.025],
    target: [-0.01, 0.019, 0.0],
    fov: 36,
  },
  {
    progress: 0.26,
    shotId: "SCENE_02",
    position: [-0.015, 0.036, -0.196],
    target: [0.0, 0.018, -0.052],
    fov: 35,
  },
  {
    progress: 0.3,
    shotId: "SCENE_02",
    position: [0.215, 0.128, -0.15],
    target: [0.0, 0.022, 0.0],
    fov: 40,
  },

  // SCENE 03 — CINEMATIC DISASSEMBLY (0.30 – 0.55, explosion 0 -> 1)
  {
    progress: 0.42,
    shotId: "SCENE_03",
    position: [0.285, 0.165, 0.085],
    target: [0.0, 0.038, 0.0],
    fov: 42,
  },
  {
    progress: 0.55,
    shotId: "SCENE_03",
    position: [0.305, 0.19, 0.305],
    target: [0.0, 0.044, 0.0],
    fov: 44,
  },

  // SCENE 04 — INTERNAL MACRO EXPLORATION (0.55 – 0.75, explosion = 1)
  {
    progress: 0.6,
    shotId: "SCENE_04",
    position: [0.205, 0.084, 0.165],
    target: [0.0, 0.05, 0.0],
    fov: 35,
  },
  {
    progress: 0.65,
    shotId: "SCENE_04",
    position: [0.19, 0.118, 0.035],
    target: [0.0, 0.088, 0.0],
    fov: 33,
  },
  {
    progress: 0.7,
    shotId: "SCENE_04",
    position: [0.155, 0.078, -0.22],
    target: [0.0, 0.022, -0.105],
    fov: 34,
  },
  {
    progress: 0.75,
    shotId: "SCENE_04",
    position: [0.295, 0.188, 0.265],
    target: [0.0, 0.044, 0.0],
    fov: 43,
  },

  // SCENE 05 — REASSEMBLY (0.75 – 0.90, explosion 1 -> 0)
  {
    progress: 0.83,
    shotId: "SCENE_05",
    position: [0.055, 0.152, 0.285],
    target: [0.0, 0.028, 0.0],
    fov: 39,
  },
  {
    progress: 0.9,
    shotId: "SCENE_05",
    position: [-0.185, 0.142, 0.255],
    target: [0.0, 0.019, 0.0],
    fov: 37,
  },

  // SCENE 06 — FINAL HERO (0.90 – 1.00, explosion = 0)
  {
    progress: 0.95,
    shotId: "SCENE_06",
    position: [-0.218, 0.152, 0.275],
    target: [0.0, 0.018, 0.0],
    fov: 35,
  },
  {
    progress: 1.0,
    shotId: "SCENE_06",
    position: [-0.245, 0.162, 0.29],
    target: [0.0, 0.018, 0.0],
    fov: 33,
  },
] as const;

const ASSEMBLED_HULL = new THREE.Box3(
  new THREE.Vector3(-0.06, -0.00745, -0.06),
  new THREE.Vector3(0.06, 0.04755, 0.06)
);

const EXPLODED_HULL = new THREE.Box3(
  new THREE.Vector3(-0.06, -0.062, -0.122),
  new THREE.Vector3(0.06, 0.158, 0.102)
);

/**
 * Deterministic Stage 6D master coordinator mapping scroll progress [0, 1]
 * cleanly into camera spline progress, explosion progress, and active scene.
 */
export class KairosMasterTimeline {
  public readonly cameraController: KairosCinematicCamera;
  public readonly scenes = KAIROS_MASTER_SCENES;

  constructor(
    waypoints: readonly KairosCameraWaypoint[] = KAIROS_MASTER_CAMERA_WAYPOINTS,
    scenes: readonly KairosMasterSceneMeta[] = KAIROS_MASTER_SCENES
  ) {
    this.cameraController = new KairosCinematicCamera(waypoints, scenes);
  }

  public getSceneForProgress(scrollProgress: number): KairosMasterSceneMeta {
    const p = Math.max(0, Math.min(1, scrollProgress));
    for (const scene of this.scenes) {
      if (p >= scene.startProgress && p <= scene.endProgress) {
        return scene;
      }
    }
    return this.scenes[this.scenes.length - 1];
  }

  /**
   * Computes deterministic explosion progress [0, 1] from master scroll progress:
   *   0.00–0.30 : 0 (Assembled)
   *   0.30–0.55 : 0 -> 1 (Staggered disassembly)
   *   0.55–0.75 : 1 (Exploded macro inspection)
   *   0.75–0.90 : 1 -> 0 (Reverse staggered reassembly)
   *   0.90–1.00 : 0 (Assembled Final Hero)
   */
  public computeExplosionProgress(scrollProgress: number): number {
    const p = Math.max(0, Math.min(1, scrollProgress));
    if (p <= 0.3) return 0;
    if (p < 0.55) return (p - 0.3) / 0.25;
    if (p <= 0.75) return 1;
    if (p < 0.9) return 1 - (p - 0.75) / 0.15;
    return 0;
  }

  public evaluate(scrollProgress: number): KairosMasterTimelineSample {
    const p = Math.max(0, Math.min(1, scrollProgress));
    return {
      scrollProgress: p,
      scene: this.getSceneForProgress(p),
      cameraProgress: p,
      explosionProgress: this.computeExplosionProgress(p),
    };
  }

  /**
   * Checks minimum distance in mm from every sampled camera position along the
   * master spline to the active bounding hull (assembled vs exploded envelope).
   */
  public auditActiveEnvelopeClearanceMm(samples = 400): {
    minClearanceMm: number;
    worstProgress: number;
    worstScene: KairosMasterSceneId;
  } {
    let minM = Infinity;
    let worstP = 0;
    let worstScene: KairosMasterSceneId = "SCENE_01";
    const pt = new THREE.Vector3();

    for (let i = 0; i <= samples; i++) {
      const p = i / samples;
      const sample = this.evaluate(p);
      const snap = this.cameraController.evaluateAt(sample.cameraProgress);
      pt.set(snap.position[0], snap.position[1], snap.position[2]);
      const hull = sample.explosionProgress > 0.05 ? EXPLODED_HULL : ASSEMBLED_HULL;
      const d = hull.distanceToPoint(pt);
      if (d < minM) {
        minM = d;
        worstP = p;
        worstScene = sample.scene.id;
      }
    }

    return {
      minClearanceMm: Math.round(minM * 10000) / 10,
      worstProgress: Math.round(worstP * 1000) / 1000,
      worstScene,
    };
  }
}

