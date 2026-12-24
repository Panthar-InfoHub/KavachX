import type * as THREE from "three";

export type KairosDeviceTier = "desktop-high" | "desktop-standard" | "mobile";

export interface KairosGraphicsProfileSpec {
  tier: KairosDeviceTier;
  tierReason: string;
  gpuRenderer: string;
  isSoftwareRenderer: boolean;
  viewportWidth: number;
  reducedMotion: boolean;
  dprMax: number;
  pixelRatio: number;
  shadowMapSize: 1024 | 2048;
  msaaSamples: number;
  aoEnabled: boolean;
  gtaoSamples: number;
  gtaoPdSamples: number;
  gtaoBlendIntensity: number;
  bloomEnabled: boolean;
  bloomStrength: number;
  vignetteEnabled: boolean;
  vignetteStrength: number;
  fxaaEnabled: boolean;
  dofEvaluatedAndSkippedReason: string;
}

const SOFTWARE_RENDERER_REGEX =
  /swiftshader|llvmpipe|softpipe|software|basic render driver|mesa offscreen/i;
const INTEGRATED_GPU_REGEX =
  /intel|uhd graphics|iris|hd graphics|radeon\(tm\) graphics|vega \d|mali|adreno|powervr|apple gpu/i;
const DISCRETE_GPU_REGEX =
  /nvidia|geforce|quadro|rtx|gtx|radeon rx|radeon pro|firepro|arc a\d|m1|m2|m3|m4/i;

export function queryWebGLRendererString(renderer: THREE.WebGLRenderer): string {
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    if (ext) {
      const unmasked = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
      if (typeof unmasked === "string" && unmasked.trim().length > 0) {
        return unmasked.trim();
      }
    }
    const basic = gl.getParameter(gl.RENDERER);
    return typeof basic === "string" && basic.trim().length > 0
      ? basic.trim()
      : "Unknown WebGL Renderer";
  } catch {
    return "Unavailable";
  }
}

/**
 * Classifies the client into one of three calibrated profiles:
 *   - desktop-high     : High-performance GPU desktop (DPR <= 2, 2048 shadow, MSAA 4x, full GTAO + Bloom)
 *   - desktop-standard : Standard laptop / integrated GPU / software rasterizer (DPR <= 1.5, 1024 shadow, light GTAO + FXAA + Bloom)
 *   - mobile           : Coarse pointer or viewport < 768 px or reduced-motion (DPR <= 1.5, 1024 shadow, Bloom + FXAA, no GTAO)
 * Never disables 3D solely because of mobile.
 */
export function detectKairosGraphicsProfile(
  renderer: THREE.WebGLRenderer,
  viewportWidth: number,
  reducedMotion: boolean
): KairosGraphicsProfileSpec {
  const gpuRenderer = queryWebGLRendererString(renderer);
  const isSoftware = SOFTWARE_RENDERER_REGEX.test(gpuRenderer);
  const isDiscrete = DISCRETE_GPU_REGEX.test(gpuRenderer) && !isSoftware;
  const isIntegrated = INTEGRATED_GPU_REGEX.test(gpuRenderer);

  const coarsePointer =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;

  const cores =
    typeof navigator !== "undefined" && typeof navigator.hardwareConcurrency === "number"
      ? navigator.hardwareConcurrency
      : 4;

  const deviceMemGb =
    typeof navigator !== "undefined" &&
    "deviceMemory" in navigator &&
    typeof (navigator as unknown as { deviceMemory?: number }).deviceMemory === "number"
      ? (navigator as unknown as { deviceMemory: number }).deviceMemory
      : 8;

  const rawDpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  const resolvedReducedMotion =
    reducedMotion ||
    (typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  let tier: KairosDeviceTier;
  let tierReason: string;

  if (viewportWidth < 768 || coarsePointer || deviceMemGb <= 3) {
    tier = "mobile";
    tierReason =
      viewportWidth < 768
        ? "mobile viewport width (<768px)"
        : coarsePointer
          ? "touch/coarse pointer device"
          : "constrained deviceMemory (<=3GB)";
  } else if (
    viewportWidth >= 1024 &&
    !isSoftware &&
    cores >= 6 &&
    (isDiscrete || (!isIntegrated && deviceMemGb >= 8))
  ) {
    tier = "desktop-high";
    tierReason = isDiscrete
      ? "discrete/high-throughput GPU desktop"
      : "multi-core high-memory desktop";
  } else {
    tier = "desktop-standard";
    tierReason = isSoftware
      ? "software/headless WebGL rasterizer detected"
      : isIntegrated
        ? "integrated laptop GPU detected"
        : "standard viewport/CPU laptop tier";
  }

  const maxCapsSamples = Math.min(4, renderer.capabilities.maxSamples || 0);
  const hasWebGL2 = renderer.capabilities.isWebGL2;

  if (tier === "desktop-high") {
    const dprMax = 2;
    return {
      tier,
      tierReason,
      gpuRenderer,
      isSoftwareRenderer: isSoftware,
      viewportWidth,
      reducedMotion: resolvedReducedMotion,
      dprMax,
      pixelRatio: Math.min(rawDpr, dprMax),
      shadowMapSize: 2048,
      msaaSamples: hasWebGL2 ? maxCapsSamples : 0,
      aoEnabled: true,
      gtaoSamples: 10,
      gtaoPdSamples: 8,
      gtaoBlendIntensity: 0.56,
      bloomEnabled: true,
      bloomStrength: 0.06,
      vignetteEnabled: true,
      vignetteStrength: 0.18,
      fxaaEnabled: !hasWebGL2 || maxCapsSamples === 0,
      dofEvaluatedAndSkippedReason:
        "BokehPass DOF skipped so fine PCB pins, ICs, and connectors remain crisp across macro depth.",
    };
  }

  if (tier === "desktop-standard") {
    const dprMax = 1.5;
    return {
      tier,
      tierReason,
      gpuRenderer,
      isSoftwareRenderer: isSoftware,
      viewportWidth,
      reducedMotion: resolvedReducedMotion,
      dprMax,
      pixelRatio: Math.min(rawDpr, dprMax),
      shadowMapSize: 1024,
      msaaSamples: 0,
      aoEnabled: !isSoftware,
      gtaoSamples: 6,
      gtaoPdSamples: 4,
      gtaoBlendIntensity: 0.48,
      bloomEnabled: true,
      bloomStrength: 0.05,
      vignetteEnabled: true,
      vignetteStrength: 0.16,
      fxaaEnabled: true,
      dofEvaluatedAndSkippedReason:
        "BokehPass DOF skipped so fine PCB pins, ICs, and connectors remain crisp across macro depth.",
    };
  }

  // Mobile profile
  const dprMax = 1.5;
  return {
    tier: "mobile",
    tierReason,
    gpuRenderer,
    isSoftwareRenderer: isSoftware,
    viewportWidth,
    reducedMotion: resolvedReducedMotion,
    dprMax,
    pixelRatio: Math.min(rawDpr, dprMax),
    shadowMapSize: 1024,
    msaaSamples: 0,
    aoEnabled: false,
    gtaoSamples: 0,
    gtaoPdSamples: 0,
    gtaoBlendIntensity: 0,
    bloomEnabled: true,
    bloomStrength: 0.04,
    vignetteEnabled: true,
    vignetteStrength: 0.14,
    fxaaEnabled: true,
    dofEvaluatedAndSkippedReason:
      "BokehPass DOF skipped so fine PCB pins, ICs, and connectors remain crisp across macro depth.",
  };
}

