import * as THREE from "three";
import { KAIROS_STUDIO_THEME } from "@/components/kairos-3d/kairos-model-config";

export interface StudioLightingRig {
  updateForExplosion: (explosionProgress: number) => void;
  dispose: () => void;
}

/**
 * Generates an HDR-balanced custom photography softbox scene for PMREM reflections:
 * long overhead softbox strip + warm key panel + cool rim strip + dark obsidian floor
 * so metallic shields, anodized fins, and chamfered corners catch realistic studio gradients.
 */
function buildKairosStudioEnvironmentScene(): THREE.Scene {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x05070c);

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const makeLightFormer = (
    hex: number,
    intensity: number,
    pos: [number, number, number],
    rot: [number, number, number],
    scale: [number, number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(hex).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    envScene.add(mesh);
    return mat;
  };

  const mats: THREE.Material[] = [
    // Wide overhead main softbox strip
    makeLightFormer(0xf5f8ff, 3.6, [0, 8.0, 0.8], [Math.PI / 2, 0, 0], [11.0, 4.5, 1]),
    // Front-right key softbox panel
    makeLightFormer(0xfff5e8, 2.8, [7.5, 4.2, 6.5], [0.25, -Math.PI * 0.72, 0], [6.5, 5.0, 1]),
    // Front-left cool bounce panel
    makeLightFormer(0xb8d4ff, 1.9, [-7.8, 3.4, 5.5], [0.2, Math.PI * 0.65, 0], [6.0, 4.5, 1]),
    // Crisp cool rim strip behind enclosure (-Z)
    makeLightFormer(0xdbeaff, 3.4, [-2.5, 4.8, -8.2], [0.35, 0.25, 0], [9.5, 2.8, 1]),
    // Rear I/O reflection strip (+X/-Z quarter)
    makeLightFormer(0xe6efff, 2.5, [4.5, 2.4, -8.5], [0.15, -0.45, 0], [5.5, 2.6, 1]),
    // Subtle underside bounce so anodized bottom & screws stay separated when tilted
    makeLightFormer(0x90a4c2, 0.85, [0, -7.0, 1.0], [-Math.PI / 2, 0, 0], [10.0, 10.0, 1]),
  ];

  // Store disposable references cleanly on scene userData
  envScene.userData.__disposeEnv = () => {
    panelGeo.dispose();
    for (const m of mats) m.dispose();
  };

  return envScene;
}

function createContactShadowTexture(isLight: boolean): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size / 2;
    ctx.clearRect(0, 0, size, size);

    // Wide soft diffuse studio bounce shadow
    const outer = ctx.createRadialGradient(half, half, 0, half, half, half);
    if (isLight) {
      outer.addColorStop(0.0, "rgba(18, 25, 38, 0.34)");
      outer.addColorStop(0.32, "rgba(22, 30, 45, 0.22)");
      outer.addColorStop(0.62, "rgba(28, 38, 56, 0.08)");
      outer.addColorStop(0.86, "rgba(28, 38, 56, 0.02)");
      outer.addColorStop(1.0, "rgba(28, 38, 56, 0.0)");
    } else {
      outer.addColorStop(0.0, "rgba(0, 0, 0, 0.68)");
      outer.addColorStop(0.45, "rgba(0, 0, 0, 0.42)");
      outer.addColorStop(0.75, "rgba(0, 0, 0, 0.14)");
      outer.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    }
    ctx.fillStyle = outer;
    ctx.fillRect(0, 0, size, size);

    // Tighter ambient occlusion core directly underneath the enclosure base
    if (isLight) {
      const core = ctx.createRadialGradient(half, half, 0, half, half, half * 0.48);
      core.addColorStop(0.0, "rgba(12, 17, 26, 0.38)");
      core.addColorStop(0.55, "rgba(12, 17, 26, 0.20)");
      core.addColorStop(1.0, "rgba(12, 17, 26, 0.0)");
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, size, size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural screen-space light-grey industrial photography studio backdrop.
 * Uses ACESFilmic-calibrated linear values (all < 2.65 bloom threshold) with
 * subtle gradient dithering so there is zero banding, pure white washout, or
 * hard circular pedestal artifacts across every camera angle.
 */
function createLightStudioBackdropMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    side: THREE.BackSide,
    vertexShader: /* glsl */ `
      varying vec2 vScreenUv;
      void main() {
        vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vScreenUv = (clipPos.xy / clipPos.w) * 0.5 + 0.5;
        gl_Position = clipPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vScreenUv;

      // Subtle interleaved gradient noise to eliminate 8-bit banding
      float ign(vec2 p) {
        return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
      }

      void main() {
        vec2 uv = vScreenUv;

        // Soft studio key illumination pool slightly above center behind product
        vec2 keyCenter = vec2(0.50, 0.54);
        float keyDist = length((uv - keyCenter) * vec2(1.05, 1.32));
        float keyPool = exp(-keyDist * keyDist * 2.15);

        // Subtle outer studio vignette falloff toward edges
        vec2 edgeDelta = (uv - vec2(0.50, 0.50)) * vec2(1.18, 1.05);
        float edgeFalloff = smoothstep(0.28, 0.96, length(edgeDelta));

        // Faint cyclorama vertical studio-floor gradient
        float floorGrad = smoothstep(0.0, 0.62, uv.y);

        // ACESFilmic-calibrated linear palette (stays below bloom threshold 2.65)
        // Targets sRGB: #F7F8FA center, #E9EDF2 main, #E5EBF2 cool tint, #DCE2E9 outer
        vec3 colCenter = vec3(2.26, 2.31, 2.40);
        vec3 colMain   = vec3(1.56, 1.66, 1.80);
        vec3 colCool   = vec3(1.44, 1.59, 1.78);
        vec3 colOuter  = vec3(1.18, 1.29, 1.44);

        vec3 color = mix(colCool, colMain, floorGrad);
        color = mix(color, colCenter, keyPool * 0.88);
        color = mix(color, colOuter, edgeFalloff * 0.85);

        // Subtle cool-grey shadow wash along lower studio floor
        float lowerFloor = (1.0 - smoothstep(0.0, 0.42, uv.y)) * 0.14;
        color = mix(color, colOuter * 0.96, lowerFloor);

        // Anti-banding dither
        float dither = (ign(gl_FragCoord.xy) - 0.5) * 0.008;
        gl_FragColor = vec4(max(color + dither, vec3(0.0)), 1.0);
      }
    `,
  });
}

/**
 * Configures balanced dark-studio hardware film lighting, custom softbox PMREM
 * reflections, high-res directional shadow map, and grounded contact shadow plinth.
 */
export function setupKairosStudioLighting(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  shadowMapSize = 2048,
  theme: "dark" | "light" = "dark"
): StudioLightingRig {
  const isLight = theme === "light";
  scene.background = isLight
    ? new THREE.Color(1.56, 1.66, 1.80)
    : new THREE.Color(KAIROS_STUDIO_THEME.backgroundHex);

  let studioBackdrop: THREE.Mesh | null = null;
  let backdropGeo: THREE.SphereGeometry | null = null;
  let backdropMat: THREE.ShaderMaterial | null = null;
  if (isLight) {
    backdropGeo = new THREE.SphereGeometry(2.6, 24, 16);
    backdropMat = createLightStudioBackdropMaterial();
    studioBackdrop = new THREE.Mesh(backdropGeo, backdropMat);
    studioBackdrop.name = "__KAIROS_LIGHT_STUDIO_BACKDROP__";
    studioBackdrop.renderOrder = -1000;
    studioBackdrop.frustumCulled = false;
    scene.add(studioBackdrop);
  }

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const studioEnvScene = buildKairosStudioEnvironmentScene();
  const envRenderTarget = pmremGenerator.fromScene(studioEnvScene, 0.035);
  scene.environment = envRenderTarget.texture;
  scene.environmentIntensity = 0.85;
  (studioEnvScene.userData.__disposeEnv as (() => void) | undefined)?.();
  pmremGenerator.dispose();

  // Balanced cool-slate upper / deep obsidian lower ambient hemisphere bounce
  const hemiLight = new THREE.HemisphereLight(0xd9e3f5, 0x0b0e15, 0.42);
  scene.add(hemiLight);

  // Soft primary key light (front-right overhead)
  const keyLight = new THREE.DirectionalLight(0xfff9f0, 2.35);
  keyLight.position.set(0.34, 0.38, 0.32);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  keyLight.shadow.camera.near = 0.08;
  keyLight.shadow.camera.far = 1.3;
  keyLight.shadow.camera.left = -0.145;
  keyLight.shadow.camera.right = 0.145;
  keyLight.shadow.camera.top = 0.175;
  keyLight.shadow.camera.bottom = -0.145;
  keyLight.shadow.bias = -0.00035;
  keyLight.shadow.normalBias = 0.0012;
  keyLight.shadow.radius = 2.6;
  scene.add(keyLight);

  // Controlled cool fill light (front-left)
  const fillLight = new THREE.DirectionalLight(0xd4e2ff, 0.96);
  fillLight.position.set(-0.36, 0.2, 0.24);
  scene.add(fillLight);

  // Crisp silhouette rim light (rear-left overhead)
  const rimLight = new THREE.DirectionalLight(0xe4eeff, 1.85);
  rimLight.position.set(-0.24, 0.27, -0.36);
  scene.add(rimLight);

  // Secondary rear-right grazing rim light for I/O ports and heatsink fins
  // Positioned off Scene 06's flat top-cover mirror reflection axis to prevent center-X bloom glare
  const rearRimLight = new THREE.DirectionalLight(0xeaf2ff, 1.15);
  rearRimLight.position.set(0.38, 0.2, -0.1);
  scene.add(rearRimLight);

  // Subtle underside bounce so bottom panel, louvers, and feet separate cleanly
  const underFill = new THREE.DirectionalLight(0xc8d5e8, 0.62);
  underFill.position.set(0.06, -0.32, 0.12);
  scene.add(underFill);

  // Directional shadow-catcher plane beneath rubber feet
  const shadowGeo = new THREE.CircleGeometry(0.28, 64);
  shadowGeo.rotateX(-Math.PI / 2);
  const baseShadowOpacity = isLight ? 0.28 : 0.44;
  const shadowMat = new THREE.ShadowMaterial({ opacity: baseShadowOpacity });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.name = "__KAIROS_STUDIO_SHADOW_PLANE__";
  shadowPlane.position.y = -0.00755;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // Soft radial ambient contact-shadow disc directly under enclosure footprint
  const contactTex = createContactShadowTexture(isLight);
  const contactGeo = new THREE.CircleGeometry(isLight ? 0.165 : 0.125, 64);
  contactGeo.rotateX(-Math.PI / 2);
  const baseContactOpacity = isLight ? 0.85 : 0.85;
  const contactMat = new THREE.MeshBasicMaterial({
    map: contactTex,
    transparent: true,
    opacity: baseContactOpacity,
    depthWrite: false,
  });
  const contactDisc = new THREE.Mesh(contactGeo, contactMat);
  contactDisc.name = "__KAIROS_STUDIO_CONTACT_AO__";
  contactDisc.position.y = -0.0075;
  scene.add(contactDisc);

  return {
    updateForExplosion: (explosionProgress: number) => {
      // Fade floor contact disc smoothly when bottom panel/feet lower below resting plane
      const fade = 1.0 - THREE.MathUtils.smoothstep(explosionProgress, 0.12, 0.72);
      contactMat.opacity = baseContactOpacity * fade;
      shadowMat.opacity = baseShadowOpacity * (0.28 + 0.72 * fade);
      contactDisc.visible = fade > 0.02;
    },
    dispose: () => {
      if (studioBackdrop) {
        scene.remove(studioBackdrop);
      }
      backdropGeo?.dispose();
      backdropMat?.dispose();
      scene.remove(
        hemiLight,
        keyLight,
        fillLight,
        rimLight,
        rearRimLight,
        underFill,
        shadowPlane,
        contactDisc
      );
      scene.environment = null;
      envRenderTarget.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      contactTex.dispose();
    },
  };
}
