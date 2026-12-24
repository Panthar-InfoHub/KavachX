import * as THREE from "three";

export type KairosShotId =
  | "SHOT_01"
  | "SHOT_02"
  | "SHOT_03"
  | "SHOT_04"
  | "SCENE_01"
  | "SCENE_02"
  | "SCENE_03"
  | "SCENE_04"
  | "SCENE_05"
  | "SCENE_06";

export interface KairosCameraWaypoint {
  /** Normalized timeline progress in [0, 1] */
  progress: number;
  /** Shot identifier */
  shotId: KairosShotId;
  /** Camera position in glTF Y-up world coordinates (metres) */
  position: readonly [number, number, number];
  /** Independent look-at target in glTF Y-up world coordinates (metres) */
  target: readonly [number, number, number];
  /** Vertical field-of-view (degrees) at this waypoint */
  fov: number;
}

export interface KairosShotMeta {
  id: KairosShotId;
  code: string;
  title: string;
  subtitle: string;
  startProgress: number;
  endProgress: number;
}

export interface KairosCinematicSnapshot {
  progress: number;
  shot: KairosShotMeta;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  enclosureClearanceMm: number;
}

/**
 * Product outer bounding box in glTF Y-up world coordinates (metres):
 *   Width  X: [-0.060, +0.060] (120 mm)
 *   Height Y: [-0.00745, +0.04755] (55 mm)
 *   Depth  Z: [-0.060, +0.060] (120 mm; +Z = Front, -Z = Rear I/O)
 */
const ENCLOSURE_BOX = new THREE.Box3(
  new THREE.Vector3(-0.06, -0.00745, -0.06),
  new THREE.Vector3(0.06, 0.04755, 0.06)
);

export const KAIROS_CINEMATIC_SHOTS: readonly KairosShotMeta[] = [
  {
    id: "SHOT_01",
    code: "01",
    title: "Product Hero Reveal",
    subtitle: "Wide three-quarter silhouette transitioning to front-top hardware stance.",
    startProgress: 0.0,
    endProgress: 0.25,
  },
  {
    id: "SHOT_02",
    code: "02",
    title: "Exterior Camera Journey",
    subtitle: "Continuous orbital sweep across side louvers, rear I/O ports, and opposite vents.",
    startProgress: 0.25,
    endProgress: 0.63,
  },
  {
    id: "SHOT_03",
    code: "03",
    title: "Internal Macro Exploration",
    subtitle: "Close-range gaze through top cooling vents toward the anodized heatsink and rear connectors.",
    startProgress: 0.63,
    endProgress: 0.85,
  },
  {
    id: "SHOT_04",
    code: "04",
    title: "Exploded Assembly Framing",
    subtitle: "Balanced wide three-quarter composition calibrated for full vertical disassembly headroom.",
    startProgress: 0.85,
    endProgress: 1.0,
  },
] as const;

/**
 * Default configurable spline waypoints covering all 4 shots.
 * Kept strictly outside the 120 x 55 x 120 mm enclosure with >= 30 mm clearance.
 */
export const DEFAULT_CINEMATIC_WAYPOINTS: readonly KairosCameraWaypoint[] = [
  // SHOT 01 — Product Hero Reveal
  {
    progress: 0.0,
    shotId: "SHOT_01",
    position: [0.245, 0.165, 0.265],
    target: [0.0, 0.016, 0.0],
    fov: 32,
  },
  {
    progress: 0.12,
    shotId: "SHOT_01",
    position: [0.185, 0.122, 0.205],
    target: [0.0, 0.018, 0.0],
    fov: 35,
  },
  {
    progress: 0.25,
    shotId: "SHOT_01",
    position: [0.148, 0.092, 0.162],
    target: [0.0, 0.018, 0.0],
    fov: 38,
  },

  // SHOT 02 — Exterior Camera Journey (Front -> +X Louvers -> Rear I/O -> -X Louvers -> Front-Left 3/4)
  {
    progress: 0.32,
    shotId: "SHOT_02",
    position: [0.068, 0.058, 0.188],
    target: [0.0, 0.018, 0.015],
    fov: 38,
  },
  {
    progress: 0.40,
    shotId: "SHOT_02",
    position: [0.195, 0.048, 0.042],
    target: [0.02, 0.02, 0.0],
    fov: 36,
  },
  {
    progress: 0.47,
    shotId: "SHOT_02",
    position: [0.135, 0.042, -0.165],
    target: [0.0, 0.018, -0.042],
    fov: 35,
  },
  {
    progress: 0.52,
    shotId: "SHOT_02",
    position: [0.012, 0.032, -0.196],
    target: [0.0, 0.017, -0.056],
    fov: 34,
  },
  {
    progress: 0.58,
    shotId: "SHOT_02",
    position: [-0.188, 0.054, -0.055],
    target: [-0.01, 0.02, 0.0],
    fov: 36,
  },
  {
    progress: 0.63,
    shotId: "SHOT_02",
    position: [-0.155, 0.098, 0.145],
    target: [0.0, 0.018, 0.0],
    fov: 38,
  },

  // SHOT 03 — Internal Macro Exploration (Top Vents -> Heatsink/SoC -> Rear Connectors -> Pull Back)
  {
    progress: 0.68,
    shotId: "SHOT_03",
    position: [-0.105, 0.145, 0.105],
    target: [0.0, 0.024, 0.0],
    fov: 35,
  },
  {
    progress: 0.74,
    shotId: "SHOT_03",
    position: [0.048, 0.158, 0.072],
    target: [0.0, 0.024, -0.004],
    fov: 33,
  },
  {
    progress: 0.80,
    shotId: "SHOT_03",
    position: [0.055, 0.095, -0.145],
    target: [0.005, 0.02, -0.042],
    fov: 33,
  },
  {
    progress: 0.85,
    shotId: "SHOT_03",
    position: [0.155, 0.122, -0.155],
    target: [0.0, 0.02, 0.0],
    fov: 36,
  },

  // SHOT 04 — Exploded Assembly Framing
  {
    progress: 0.92,
    shotId: "SHOT_04",
    position: [0.22, 0.146, 0.095],
    target: [0.0, 0.022, 0.0],
    fov: 38,
  },
  {
    progress: 1.0,
    shotId: "SHOT_04",
    position: [0.305, 0.19, 0.305],
    target: [0.0, 0.044, 0.0],
    fov: 44,
  },
] as const;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(edge1 - edge0, 1e-6)));
  return t * t * (3 - 2 * t);
}

/**
 * Reusable spline camera controller managing separate CatmullRomCurve3 paths
 * for camera position and look-at target plus smooth FOV transitions.
 */
export class KairosCinematicCamera {
  private readonly waypoints: KairosCameraWaypoint[];
  private readonly shots: readonly KairosShotMeta[];
  private readonly positionCurve: THREE.CatmullRomCurve3;
  private readonly targetCurve: THREE.CatmullRomCurve3;
  private readonly worldUp = new THREE.Vector3(0, 1, 0);

  private currentProgress = 0;
  private readonly currentPosition = new THREE.Vector3();
  private readonly currentTarget = new THREE.Vector3();
  private currentFov = 32;

  constructor(
    waypoints: readonly KairosCameraWaypoint[] = DEFAULT_CINEMATIC_WAYPOINTS,
    shots: readonly KairosShotMeta[] = KAIROS_CINEMATIC_SHOTS
  ) {
    if (waypoints.length < 4) {
      throw new Error("KairosCinematicCamera requires at least 4 waypoints.");
    }
    this.waypoints = [...waypoints].sort((a, b) => a.progress - b.progress);
    this.shots = shots;

    const posPts = this.waypoints.map(
      (wp) => new THREE.Vector3(wp.position[0], wp.position[1], wp.position[2])
    );
    const tgtPts = this.waypoints.map(
      (wp) => new THREE.Vector3(wp.target[0], wp.target[1], wp.target[2])
    );

    // Centripetal Catmull-Rom prevents self-intersections, cusps, and tight-turn overshoot
    this.positionCurve = new THREE.CatmullRomCurve3(posPts, false, "centripetal", 0.5);
    this.targetCurve = new THREE.CatmullRomCurve3(tgtPts, false, "centripetal", 0.5);

    this.evaluateAt(0);
  }

  /**
   * Maps normalized global progress t in [0, 1] onto piecewise waypoint curve parameter u
   * so waypoint arrival timings match shot boundaries accurately.
   */
  private progressToSplineU(t: number): number {
    const clamped = Math.max(0, Math.min(1, t));
    const n = this.waypoints.length;
    if (clamped <= this.waypoints[0].progress) return 0;
    if (clamped >= this.waypoints[n - 1].progress) return 1;

    for (let i = 0; i < n - 1; i++) {
      const a = this.waypoints[i];
      const b = this.waypoints[i + 1];
      if (clamped >= a.progress && clamped <= b.progress) {
        const localT = (clamped - a.progress) / Math.max(b.progress - a.progress, 1e-6);
        return (i + localT) / (n - 1);
      }
    }
    return clamped;
  }

  private interpolateFov(t: number): number {
    const clamped = Math.max(0, Math.min(1, t));
    const n = this.waypoints.length;
    if (clamped <= this.waypoints[0].progress) return this.waypoints[0].fov;
    if (clamped >= this.waypoints[n - 1].progress) return this.waypoints[n - 1].fov;

    for (let i = 0; i < n - 1; i++) {
      const a = this.waypoints[i];
      const b = this.waypoints[i + 1];
      if (clamped >= a.progress && clamped <= b.progress) {
        const s = smoothstep(a.progress, b.progress, clamped);
        return a.fov + (b.fov - a.fov) * s;
      }
    }
    return this.waypoints[0].fov;
  }

  public getShotForProgress(t: number): KairosShotMeta {
    const clamped = Math.max(0, Math.min(1, t));
    for (const shot of this.shots) {
      if (clamped >= shot.startProgress && clamped <= shot.endProgress) {
        return shot;
      }
    }
    return this.shots[this.shots.length - 1];
  }

  public evaluateAt(progress: number): KairosCinematicSnapshot {
    const clamped = Math.max(0, Math.min(1, progress));
    this.currentProgress = clamped;

    const u = this.progressToSplineU(clamped);
    this.positionCurve.getPoint(u, this.currentPosition);
    this.targetCurve.getPoint(u, this.currentTarget);
    this.currentFov = this.interpolateFov(clamped);

    const clearanceM = ENCLOSURE_BOX.distanceToPoint(this.currentPosition);

    return {
      progress: clamped,
      shot: this.getShotForProgress(clamped),
      position: [
        this.currentPosition.x,
        this.currentPosition.y,
        this.currentPosition.z,
      ],
      target: [
        this.currentTarget.x,
        this.currentTarget.y,
        this.currentTarget.z,
      ],
      fov: this.currentFov,
      enclosureClearanceMm: Math.round(clearanceM * 10000) / 10,
    };
  }

  /**
   * Applies evaluated spline pose, look-at orientation, and aspect-safe FOV
   * safely to a Three.js PerspectiveCamera without gimbal roll.
   */
  public applyToCamera(
    camera: THREE.PerspectiveCamera,
    progress: number
  ): KairosCinematicSnapshot {
    const snap = this.evaluateAt(progress);

    camera.up.copy(this.worldUp);
    camera.position.copy(this.currentPosition);
    camera.lookAt(this.currentTarget);

    // Widen vertical FOV slightly on portrait viewports so horizontal framing stays intact
    const responsiveFov =
      camera.aspect < 1.0
        ? Math.min(58, snap.fov / Math.max(0.68, camera.aspect))
        : snap.fov;

    if (Math.abs(camera.fov - responsiveFov) > 1e-3) {
      camera.fov = responsiveFov;
      camera.updateProjectionMatrix();
    }

    return { ...snap, fov: responsiveFov };
  }

  public getProgress(): number {
    return this.currentProgress;
  }

  public getCurrentTarget(): THREE.Vector3 {
    return this.currentTarget.clone();
  }

  public getWaypoints(): readonly KairosCameraWaypoint[] {
    return this.waypoints;
  }

  public samplePositionPath(segments = 160): THREE.Vector3[] {
    return this.positionCurve.getPoints(segments);
  }

  public sampleTargetPath(segments = 160): THREE.Vector3[] {
    return this.targetCurve.getPoints(segments);
  }

  /**
   * Validates minimum distance from any sampled point on the camera spline
   * to the 120 x 55 x 120 mm enclosure bounding volume.
   */
  public auditMinClearanceMm(samples = 240): number {
    let minM = Infinity;
    const pt = new THREE.Vector3();
    for (let i = 0; i <= samples; i++) {
      this.positionCurve.getPoint(i / samples, pt);
      const d = ENCLOSURE_BOX.distanceToPoint(pt);
      if (d < minM) minM = d;
    }
    return Math.round(minM * 10000) / 10;
  }
}

