import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { FXAAShader } from "three/addons/shaders/FXAAShader.js";
import type { KairosDeviceTier, KairosGraphicsProfileSpec } from "./graphics-profile";

export interface KairosPostProcessingConfig {
  tier: KairosDeviceTier;
  pixelRatio: number;
  msaaSamples: number;
  aoEnabled: boolean;
  bloomEnabled: boolean;
  vignetteEnabled: boolean;
  fxaaEnabled: boolean;
  dofEvaluatedAndSkippedReason: string;
}

export interface KairosPostProcessingRig {
  config: KairosPostProcessingConfig;
  composer: EffectComposer;
  setSize: (width: number, height: number, pixelRatio: number) => void;
  setAOModeForExplosion: (explosionProgress: number) => void;
  render: () => void;
  dispose: () => void;
}

/**
 * Post-tonemap multiplicative radial vignette shader that darkens outer frame
 * subtly without lifting black studio corners.
 */
const KairosVignetteShader = {
  name: "KairosVignetteShader",
  uniforms: {
    tDiffuse: { value: null },
    uInnerRadius: { value: 0.56 },
    uOuterRadius: { value: 1.28 },
    uStrength: { value: 0.18 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uInnerRadius;
    uniform float uOuterRadius;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      float dist = length((vUv - vec2(0.5)) * vec2(1.15, 1.0));
      float vig = smoothstep(uInnerRadius, uOuterRadius, dist);
      texel.rgb *= (1.0 - vig * uStrength);
      gl_FragColor = texel;
    }
  `,
};

/**
 * Builds the Stage 6E/6F adaptive post-processing pipeline driven by KairosGraphicsProfileSpec.
 */
export function setupKairosPostProcessing(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number,
  profileSpec: KairosGraphicsProfileSpec,
  theme: "dark" | "light" = "dark"
): KairosPostProcessingRig {
  const pixelRatio = profileSpec.pixelRatio;
  const rtWidth = Math.max(Math.round(width * pixelRatio), 1);
  const rtHeight = Math.max(Math.round(height * pixelRatio), 1);

  const renderTarget = new THREE.WebGLRenderTarget(rtWidth, rtHeight, {
    type: THREE.HalfFloatType,
    samples: profileSpec.msaaSamples,
  });
  renderTarget.texture.name = "KairosComposerTarget";

  const composer = new EffectComposer(renderer, renderTarget);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  let gtaoPass: GTAOPass | null = null;
  if (profileSpec.aoEnabled) {
    gtaoPass = new GTAOPass(scene, camera, rtWidth, rtHeight);
    gtaoPass.updateGtaoMaterial({
      radius: 0.016,
      distanceExponent: 2.0,
      thickness: 0.022,
      scale: 1.0,
      samples: profileSpec.gtaoSamples,
    });
    gtaoPass.updatePdMaterial({
      rings: 2,
      samples: profileSpec.gtaoPdSamples,
      lumaPhi: 10.0,
      depthPhi: 2.5,
      normalPhi: 3.0,
      radius: 5.0,
    });
    gtaoPass.output = GTAOPass.OUTPUT.Default;
    gtaoPass.blendIntensity = profileSpec.gtaoBlendIntensity;
    composer.addPass(gtaoPass);
  }

  let bloomPass: UnrealBloomPass | null = null;
  if (profileSpec.bloomEnabled) {
    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      profileSpec.bloomStrength,
      0.22,
      2.65
    );
    composer.addPass(bloomPass);
  }

  // Accurate ACESFilmicToneMapping + sRGB conversion
  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  let vignettePass: ShaderPass | null = null;
  if (profileSpec.vignetteEnabled && theme !== "light") {
    vignettePass = new ShaderPass(KairosVignetteShader);
    vignettePass.uniforms.uStrength.value = profileSpec.vignetteStrength;
    composer.addPass(vignettePass);
  }

  let fxaaPass: ShaderPass | null = null;
  if (profileSpec.fxaaEnabled) {
    fxaaPass = new ShaderPass(FXAAShader);
    fxaaPass.uniforms.resolution.value.set(1 / rtWidth, 1 / rtHeight);
    composer.addPass(fxaaPass);
  }

  const config: KairosPostProcessingConfig = {
    tier: profileSpec.tier,
    pixelRatio,
    msaaSamples: profileSpec.msaaSamples,
    aoEnabled: Boolean(gtaoPass),
    bloomEnabled: Boolean(bloomPass),
    vignetteEnabled: Boolean(vignettePass),
    fxaaEnabled: Boolean(fxaaPass),
    dofEvaluatedAndSkippedReason: profileSpec.dofEvaluatedAndSkippedReason,
  };

  return {
    config,
    composer,
    setSize: (w: number, h: number, pr: number) => {
      const rw = Math.max(Math.round(w * pr), 1);
      const rh = Math.max(Math.round(h * pr), 1);
      composer.setPixelRatio(pr);
      composer.setSize(w, h);
      bloomPass?.resolution.set(w, h);
      if (fxaaPass) {
        fxaaPass.uniforms.resolution.value.set(1 / rw, 1 / rh);
      }
    },
    setAOModeForExplosion: (explosionProgress: number) => {
      if (!gtaoPass) return;
      const base = profileSpec.gtaoBlendIntensity;
      gtaoPass.blendIntensity = THREE.MathUtils.lerp(base, base * 0.75, explosionProgress);
    },
    render: () => {
      composer.render();
    },
    dispose: () => {
      gtaoPass?.dispose();
      bloomPass?.dispose();
      outputPass.dispose();
      vignettePass?.dispose();
      fxaaPass?.dispose();
      composer.dispose();
      renderTarget.dispose();
    },
  };
}
