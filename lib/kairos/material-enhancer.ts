import * as THREE from "three";

export type KairosSurfacePattern =
  | "NONE"
  | "POLYMER_LAYER"
  | "BEAD_BLAST"
  | "BRUSHED_METAL"
  | "FIBERGLASS_WEAVE";

export interface KairosMaterialRecipe {
  colorHex: number;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  sheen?: number;
  sheenRoughness?: number;
  sheenColorHex?: number;
  ior?: number;
  reflectivity?: number;
  envMapIntensity: number;
  emissiveHex?: number;
  emissiveIntensity?: number;
  pattern: KairosSurfacePattern;
  roughnessVariation: number;
  colorVariation: number;
  bumpStrength: number;
}

/**
 * Reusable material recipes calibrated for all 32 unique GLB material names.
 * Preserves mechanical & visual separation between matte polymer, satin bottom plate,
 * anodized aluminum heatsink, black oxide hardware, brushed steel shields, and PCB.
 */
export const KAIROS_MATERIAL_RECIPES: Readonly<Record<string, KairosMaterialRecipe>> = {
  // Deep graphite matte-black enclosure with restrained micro-grain & printed layer texture
  KAIROS_Black_3D_Printed_Polymer: {
    colorHex: 0x1a1e25,
    metalness: 0.04,
    roughness: 0.56,
    clearcoat: 0.06,
    clearcoatRoughness: 0.55,
    sheen: 0.14,
    sheenRoughness: 0.68,
    sheenColorHex: 0x2f3746,
    envMapIntensity: 0.72,
    pattern: "POLYMER_LAYER",
    roughnessVariation: 0.045,
    colorVariation: 0.035,
    bumpStrength: 0.016,
  },
  // Satin graphite bottom chassis (distinct roughness & higher sheen vs top/main housing)
  KAIROS_Tech_Bottom_Panel: {
    colorHex: 0x222731,
    metalness: 0.2,
    roughness: 0.62,
    clearcoat: 0.08,
    clearcoatRoughness: 0.48,
    envMapIntensity: 0.78,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.04,
    colorVariation: 0.03,
    bumpStrength: 0.012,
  },
  // High-friction matte elastomeric feet
  KAIROS_Tech_Rubber_Foot: {
    colorHex: 0x121419,
    metalness: 0.0,
    roughness: 0.9,
    sheen: 0.08,
    sheenRoughness: 0.85,
    envMapIntensity: 0.35,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.03,
    colorVariation: 0.02,
    bumpStrength: 0.018,
  },
  // Dark anodized brushed aluminum heatsink (lifted out of black crush so fins read clearly)
  KAIROS_Tech_Heatsink_Anodized: {
    colorHex: 0x3b4250,
    metalness: 0.9,
    roughness: 0.33,
    clearcoat: 0.14,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.15,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.04,
    colorVariation: 0.03,
    bumpStrength: 0.012,
  },
  // Emerald/forest PCB solder mask with protective glossy lacquer clearcoat & FR-4 micro-weave
  KAIROS_Tech_PCB_Green: {
    colorHex: 0x14532d,
    metalness: 0.03,
    roughness: 0.3,
    clearcoat: 0.45,
    clearcoatRoughness: 0.2,
    ior: 1.52,
    envMapIntensity: 0.88,
    pattern: "FIBERGLASS_WEAVE",
    roughnessVariation: 0.025,
    colorVariation: 0.02,
    bumpStrength: 0.008,
  },
  KAIROS_Mat_PCB_GoldPad: {
    colorHex: 0xd4a644,
    metalness: 0.95,
    roughness: 0.22,
    envMapIntensity: 1.15,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.005,
  },
  // Matte epoxy IC silicon packages
  KAIROS_Tech_IC_Package: {
    colorHex: 0x20232b,
    metalness: 0.04,
    roughness: 0.46,
    clearcoat: 0.05,
    clearcoatRoughness: 0.42,
    envMapIntensity: 0.62,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.03,
    colorVariation: 0.02,
    bumpStrength: 0.008,
  },
  // Brushed stainless/nickel connector shells (USB, HDMI, RJ45, RF shields)
  KAIROS_Tech_Shield_Metal: {
    colorHex: 0xbcc4cf,
    metalness: 0.94,
    roughness: 0.26,
    envMapIntensity: 1.1,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.035,
    colorVariation: 0.02,
    bumpStrength: 0.011,
  },
  KAIROS_Tech_Standoff_Steel: {
    colorHex: 0xc2c8d1,
    metalness: 0.94,
    roughness: 0.24,
    envMapIntensity: 1.1,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.03,
    colorVariation: 0.02,
    bumpStrength: 0.009,
  },
  // Black-oxide machined steel fasteners (distinguishable from matte enclosure plastic)
  KAIROS_Tech_Screw_Dark: {
    colorHex: 0x2c313b,
    metalness: 0.86,
    roughness: 0.3,
    clearcoat: 0.1,
    clearcoatRoughness: 0.26,
    envMapIntensity: 1.05,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.03,
    colorVariation: 0.025,
    bumpStrength: 0.01,
  },
  // Satin black-anodized / powder-coated steel I/O bracket
  KAIROS_Tech_Bracket_Black: {
    colorHex: 0x272b34,
    metalness: 0.72,
    roughness: 0.37,
    envMapIntensity: 0.98,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.035,
    colorVariation: 0.025,
    bumpStrength: 0.011,
  },
  KAIROS_Tech_DC_Housing: {
    colorHex: 0x3b404c,
    metalness: 0.65,
    roughness: 0.34,
    envMapIntensity: 0.95,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.03,
    colorVariation: 0.02,
    bumpStrength: 0.009,
  },
  KAIROS_Tech_Gold_Contacts: {
    colorHex: 0xe3b33a,
    metalness: 0.96,
    roughness: 0.19,
    envMapIntensity: 1.2,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.004,
  },
  KAIROS_Tech_Brass_SMA: {
    colorHex: 0xd9a841,
    metalness: 0.95,
    roughness: 0.22,
    envMapIntensity: 1.15,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.025,
    colorVariation: 0.015,
    bumpStrength: 0.008,
  },
  KAIROS_Tech_UFL_Plug: {
    colorHex: 0xd6a648,
    metalness: 0.93,
    roughness: 0.24,
    envMapIntensity: 1.15,
    pattern: "BRUSHED_METAL",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.006,
  },
  KAIROS_Tech_Inductor_Grey: {
    colorHex: 0x585e68,
    metalness: 0.16,
    roughness: 0.56,
    envMapIntensity: 0.65,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.04,
    colorVariation: 0.03,
    bumpStrength: 0.012,
  },
  KAIROS_Tech_Thermal_Pad: {
    colorHex: 0x527594,
    metalness: 0.0,
    roughness: 0.78,
    envMapIntensity: 0.42,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.03,
    colorVariation: 0.02,
    bumpStrength: 0.01,
  },
  KAIROS_Tech_Header_Dark: {
    colorHex: 0x22262e,
    metalness: 0.02,
    roughness: 0.45,
    envMapIntensity: 0.6,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.025,
    colorVariation: 0.02,
    bumpStrength: 0.006,
  },
  KAIROS_Tech_Header_White: {
    colorHex: 0xc5c0b5,
    metalness: 0.0,
    roughness: 0.44,
    envMapIntensity: 0.58,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.025,
    colorVariation: 0.015,
    bumpStrength: 0.006,
  },
  KAIROS_Tech_Cable_Plug: {
    colorHex: 0xc7c2b7,
    metalness: 0.0,
    roughness: 0.44,
    envMapIntensity: 0.58,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.025,
    colorVariation: 0.015,
    bumpStrength: 0.006,
  },
  // Polyamide/Kapton flexible printed circuit ribbon
  KAIROS_Tech_FPC_Ribbon: {
    colorHex: 0xd1a366,
    metalness: 0.28,
    roughness: 0.29,
    clearcoat: 0.3,
    clearcoatRoughness: 0.24,
    envMapIntensity: 0.92,
    pattern: "FIBERGLASS_WEAVE",
    roughnessVariation: 0.02,
    colorVariation: 0.02,
    bumpStrength: 0.006,
  },
  KAIROS_Tech_FPC_Stiffener: {
    colorHex: 0x3b6ca8,
    metalness: 0.0,
    roughness: 0.36,
    clearcoat: 0.16,
    clearcoatRoughness: 0.32,
    envMapIntensity: 0.72,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.005,
  },
  KAIROS_Tech_Antenna_Body: {
    colorHex: 0x1d2129,
    metalness: 0.04,
    roughness: 0.48,
    clearcoat: 0.08,
    clearcoatRoughness: 0.45,
    envMapIntensity: 0.68,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.03,
    colorVariation: 0.02,
    bumpStrength: 0.008,
  },
  KAIROS_Tech_Antenna_Adhesive: {
    colorHex: 0x5c626e,
    metalness: 0.0,
    roughness: 0.8,
    envMapIntensity: 0.4,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.03,
    colorVariation: 0.02,
    bumpStrength: 0.01,
  },
  KAIROS_Tech_Coax_Jacket: {
    colorHex: 0x1b1e25,
    metalness: 0.02,
    roughness: 0.4,
    envMapIntensity: 0.68,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.005,
  },
  KAIROS_Tech_Wire_PowerPos: {
    colorHex: 0xb82828,
    metalness: 0.0,
    roughness: 0.38,
    envMapIntensity: 0.68,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.005,
  },
  KAIROS_Tech_Wire_PowerNeg: {
    colorHex: 0x1b1e24,
    metalness: 0.0,
    roughness: 0.38,
    envMapIntensity: 0.68,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.005,
  },
  KAIROS_Tech_Wire_Signal_A: {
    colorHex: 0x4f78b3,
    metalness: 0.0,
    roughness: 0.4,
    envMapIntensity: 0.68,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.005,
  },
  KAIROS_Tech_Wire_Signal_B: {
    colorHex: 0xb2b9c4,
    metalness: 0.0,
    roughness: 0.4,
    envMapIntensity: 0.68,
    pattern: "BEAD_BLAST",
    roughnessVariation: 0.02,
    colorVariation: 0.015,
    bumpStrength: 0.005,
  },
  KAIROS_Tech_USB_Blue: {
    colorHex: 0x1762c7,
    metalness: 0.0,
    roughness: 0.3,
    clearcoat: 0.12,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.72,
    pattern: "NONE",
    roughnessVariation: 0.0,
    colorVariation: 0.0,
    bumpStrength: 0.0,
  },
  KAIROS_Tech_LED_Green: {
    colorHex: 0x22c55e,
    metalness: 0.0,
    roughness: 0.25,
    emissiveHex: 0x16a34a,
    emissiveIntensity: 0.55,
    envMapIntensity: 0.75,
    pattern: "NONE",
    roughnessVariation: 0.0,
    colorVariation: 0.0,
    bumpStrength: 0.0,
  },
  KAIROS_Tech_LED_Amber: {
    colorHex: 0xf59e0b,
    metalness: 0.0,
    roughness: 0.25,
    emissiveHex: 0xd97706,
    emissiveIntensity: 0.55,
    envMapIntensity: 0.75,
    pattern: "NONE",
    roughnessVariation: 0.0,
    colorVariation: 0.0,
    bumpStrength: 0.0,
  },
};

const PATTERN_CODE: Readonly<Record<KairosSurfacePattern, number>> = {
  NONE: 0,
  POLYMER_LAYER: 1,
  BEAD_BLAST: 2,
  BRUSHED_METAL: 3,
  FIBERGLASS_WEAVE: 4,
};

const PROCEDURAL_GLSL_HELPERS = /* glsl */ `
float kairosHash3(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float kairosValueNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = kairosHash3(i + vec3(0.0, 0.0, 0.0));
  float n100 = kairosHash3(i + vec3(1.0, 0.0, 0.0));
  float n010 = kairosHash3(i + vec3(0.0, 1.0, 0.0));
  float n110 = kairosHash3(i + vec3(1.0, 1.0, 0.0));
  float n001 = kairosHash3(i + vec3(0.0, 0.0, 1.0));
  float n101 = kairosHash3(i + vec3(1.0, 0.0, 1.0));
  float n011 = kairosHash3(i + vec3(0.0, 1.0, 1.0));
  float n111 = kairosHash3(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  float nxy0 = mix(nx00, nx10, f.y);
  float nxy1 = mix(nx01, nx11, f.y);
  return mix(nxy0, nxy1, f.z) * 2.0 - 1.0;
}

float kairosSurfaceHeight(vec3 objPos, vec3 objNorm, int mode) {
  vec3 pMm = objPos * 1000.0;
  if (mode == 1) {
    // 3D-printed matte polymer: fine isotropic bead grain + subtle horizontal layer lines on vertical walls
    float fine = kairosValueNoise3(pMm * 4.2) * 0.68 + kairosValueNoise3(pMm * 9.5) * 0.32;
    float wallMask = 1.0 - smoothstep(0.45, 0.92, abs(objNorm.y));
    float layers = sin(pMm.y * 14.0 + fine * 0.5) * 0.34 * wallMask;
    return clamp(fine * 0.72 + layers, -1.0, 1.0);
  }
  if (mode == 2) {
    // Bead-blasted / micro-textured polymer & elastomer
    return kairosValueNoise3(pMm * 4.8) * 0.7 + kairosValueNoise3(pMm * 10.5) * 0.3;
  }
  if (mode == 3) {
    // Directional brushed anodized metal & machined steel
    vec3 stretched = vec3(pMm.x * 1.1, pMm.y * 12.0, pMm.z * 12.0);
    return kairosValueNoise3(stretched) * 0.75 + kairosValueNoise3(pMm * 6.0) * 0.25;
  }
  if (mode == 4) {
    // Subtle FR-4 fiberglass / Kapton substrate micro-weave
    float weave = cos(pMm.x * 8.5) * cos(pMm.z * 8.5) * 0.55;
    float grain = kairosValueNoise3(pMm * 3.5) * 0.45;
    return weave + grain;
  }
  return 0.0;
}

vec3 kairosPerturbNormal(vec3 dPosDx, vec3 dPosDy, vec3 surfNorm, float dHx, float dHy, float strength) {
  float lenX = length(dPosDx);
  float lenY = length(dPosDy);
  if (lenX < 1e-6 || lenY < 1e-6) return surfNorm;
  vec3 vSigmaX = dPosDx / lenX;
  vec3 vSigmaY = dPosDy / lenY;
  vec3 r1 = cross(vSigmaY, surfNorm);
  vec3 r2 = cross(surfNorm, vSigmaX);
  float fDet = dot(vSigmaX, r1);
  if (abs(fDet) < 1e-6) return surfNorm;
  float faceDir = gl_FrontFacing ? 1.0 : -1.0;
  fDet *= faceDir;
  vec3 vGrad = sign(fDet) * (dHx * r1 + dHy * r2) * strength;
  return normalize(abs(fDet) * surfNorm - vGrad);
}
`;

function injectObjectSpaceMicroSurface(
  mat: THREE.MeshPhysicalMaterial,
  recipe: KairosMaterialRecipe
): void {
  const modeCode = PATTERN_CODE[recipe.pattern];
  if (modeCode === 0) return;

  mat.customProgramCacheKey = () => `kairos-surface-v1-${recipe.pattern}`;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uKairosPattern = { value: modeCode };
    shader.uniforms.uKairosRoughVar = { value: recipe.roughnessVariation };
    shader.uniforms.uKairosColorVar = { value: recipe.colorVariation };
    shader.uniforms.uKairosBump = { value: recipe.bumpStrength };

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vKairosObjPos;
varying vec3 vKairosObjNorm;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
vKairosObjPos = position;
vKairosObjNorm = normalize(normal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vKairosObjPos;
varying vec3 vKairosObjNorm;
uniform int uKairosPattern;
uniform float uKairosRoughVar;
uniform float uKairosColorVar;
uniform float uKairosBump;
${PROCEDURAL_GLSL_HELPERS}`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
float kSurfH = kairosSurfaceHeight(vKairosObjPos, normalize(vKairosObjNorm), uKairosPattern);
roughnessFactor = clamp(roughnessFactor + kSurfH * uKairosRoughVar, 0.05, 0.98);
diffuseColor.rgb = clamp(diffuseColor.rgb * (1.0 + kSurfH * uKairosColorVar), 0.0, 1.0);`
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
if (uKairosBump > 0.0) {
  normal = kairosPerturbNormal(
    dFdx(-vViewPosition),
    dFdy(-vViewPosition),
    normal,
    dFdx(kSurfH),
    dFdy(kSurfH),
    uKairosBump
  );
}`
      );
  };
}

export interface KairosMaterialEnhancementSummary {
  upgradedMaterialCount: number;
  proceduralShaderProfiles: string[];
  textureMemoryBytes: number;
}

/**
 * Upgrades imported GLB materials into calibrated MeshPhysicalMaterials with
 * object-space procedural surface detail (without mutating the GLB or faking features).
 */
export function enhanceKairosModelMaterials(
  root: THREE.Object3D,
  envScale = 1.0
): KairosMaterialEnhancementSummary {
  const upgradedMap = new Map<THREE.Material, THREE.Material>();
  const oldToDispose = new Set<THREE.Material>();
  const profilesUsed = new Set<string>();

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const rawMats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const nextMats: THREE.Material[] = [];

    for (const srcMat of rawMats) {
      if (!srcMat) continue;
      let cached = upgradedMap.get(srcMat);
      if (!cached) {
        const recipe = KAIROS_MATERIAL_RECIPES[srcMat.name];
        let nextMat: THREE.Material;
        const hasEmbeddedPbrMaps =
          srcMat instanceof THREE.MeshStandardMaterial &&
          Boolean(
            srcMat.map ||
              srcMat.normalMap ||
              srcMat.roughnessMap ||
              srcMat.metalnessMap
          );
        if (recipe && srcMat instanceof THREE.MeshStandardMaterial && !hasEmbeddedPbrMaps) {
          const phys = new THREE.MeshPhysicalMaterial({
            name: srcMat.name,
            color: recipe.colorHex,
            metalness: recipe.metalness,
            roughness: recipe.roughness,
            clearcoat: recipe.clearcoat ?? 0.0,
            clearcoatRoughness: recipe.clearcoatRoughness ?? 0.4,
            sheen: recipe.sheen ?? 0.0,
            sheenRoughness: recipe.sheenRoughness ?? 0.7,
            sheenColor: new THREE.Color(recipe.sheenColorHex ?? 0x2a313d),
            ior: recipe.ior ?? 1.5,
            reflectivity: recipe.reflectivity ?? 0.5,
            envMapIntensity: recipe.envMapIntensity * envScale,
            emissive: new THREE.Color(recipe.emissiveHex ?? 0x000000),
            emissiveIntensity: recipe.emissiveIntensity ?? 0.0,
          });
          injectObjectSpaceMicroSurface(phys, recipe);
          profilesUsed.add(recipe.pattern);
          oldToDispose.add(srcMat);
          nextMat = phys;
        } else {
          if (srcMat instanceof THREE.MeshStandardMaterial) {
            if (srcMat.name === "KAIROS_P3B3_Top_Cover_PianoBlack") {
              // Tame harsh overhead pinpoint glare while preserving glossy piano-black lacquer
              srcMat.envMapIntensity = 0.48 * envScale;
              srcMat.roughness = 0.21;
              if (srcMat instanceof THREE.MeshPhysicalMaterial) {
                srcMat.clearcoat = 0.55;
                srcMat.clearcoatRoughness = 0.22;
              }
            } else if (srcMat.name === "KAIROS_P3B3_Center_X_Inlay") {
              srcMat.envMapIntensity = 0.75 * envScale;
            } else {
              srcMat.envMapIntensity *= envScale;
            }
            srcMat.needsUpdate = true;
          }
          nextMat = srcMat;
        }
        upgradedMap.set(srcMat, nextMat);
        cached = nextMat;
      }
      nextMats.push(cached);
    }

    obj.material = Array.isArray(obj.material) ? nextMats : (nextMats[0] ?? obj.material);
  });

  for (const old of oldToDispose) {
    old.dispose();
  }

  return {
    upgradedMaterialCount: upgradedMap.size,
    proceduralShaderProfiles: Array.from(profilesUsed),
    textureMemoryBytes: 0,
  };
}
