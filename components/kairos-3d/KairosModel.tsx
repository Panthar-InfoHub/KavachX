import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import {
  enhanceKairosModelMaterials,
  type KairosMaterialEnhancementSummary,
} from "@/lib/kairos/material-enhancer";
import {
  KAIROS_EXPECTED_NODE_COUNT,
  KAIROS_EXPECTED_NODE_NAMES,
  KAIROS_EXPECTED_SHA256,
  KAIROS_MODEL_PATH,
  type KairosLoadStats,
} from "./kairos-model-config";

export interface LoadedKairosAsset {
  root: THREE.Group;
  stats: KairosLoadStats;
  nodeMap: Map<string, THREE.Object3D>;
  materialSummary: KairosMaterialEnhancementSummary;
  cacheHit: boolean;
}

const KNOWN_GLB_FALLBACK_BYTES = 4752848;
let cachedGlbUrl: string | null = null;
let cachedGlbArrayBuffer: ArrayBuffer | null = null;
let cachedGlbSha256: string | null = null;
let inflightGlbFetch: Promise<ArrayBuffer> | null = null;

async function computeSha256Hex(buffer: ArrayBuffer): Promise<string> {
  if (typeof crypto === "undefined" || !crypto.subtle) return "unavailable";
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function fetchGlbArrayBuffer(
  onProgress?: (percent: number) => void
): Promise<{ buffer: ArrayBuffer; cacheHit: boolean }> {
  if (cachedGlbUrl !== KAIROS_MODEL_PATH) {
    cachedGlbUrl = KAIROS_MODEL_PATH;
    cachedGlbArrayBuffer = null;
    cachedGlbSha256 = null;
    inflightGlbFetch = null;
  }
  if (cachedGlbArrayBuffer) {
    onProgress?.(95);
    return { buffer: cachedGlbArrayBuffer, cacheHit: true };
  }

  if (!inflightGlbFetch) {
    inflightGlbFetch = (async () => {
      const response = await fetch(KAIROS_MODEL_PATH, { cache: "no-cache" });
      if (!response.ok) {
        throw new Error(
          `Failed to download KAIROS 3D GLB (${response.status} ${response.statusText}).`
        );
      }

      const contentLengthHeader = response.headers.get("Content-Length");
      const totalBytes = contentLengthHeader
        ? Number.parseInt(contentLengthHeader, 10) || KNOWN_GLB_FALLBACK_BYTES
        : KNOWN_GLB_FALLBACK_BYTES;

      if (!response.body) {
        const buf = await response.arrayBuffer();
        cachedGlbArrayBuffer = buf;
        onProgress?.(95);
        return buf;
      }

      const reader = response.body.getReader();
      const chunks: Uint8Array[] = [];
      let receivedBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          receivedBytes += value.byteLength;
          const pct = Math.min(94, Math.round((receivedBytes / totalBytes) * 94));
          onProgress?.(pct);
        }
      }

      const combined = new Uint8Array(receivedBytes);
      let offset = 0;
      for (const chunk of chunks) {
        combined.set(chunk, offset);
        offset += chunk.byteLength;
      }

      cachedGlbArrayBuffer = combined.buffer;
      onProgress?.(95);
      return combined.buffer;
    })().catch((err) => {
      inflightGlbFetch = null;
      throw err;
    });
  }

  const buffer = await inflightGlbFetch;
  return { buffer, cacheHit: false };
}

/**
 * Loads the verified binary GLB once per session (cached ArrayBuffer) and parses
 * fresh Three.js meshes cleanly without merging nodes, preserving all 89 names.
 */
export async function loadKairosModel(
  onProgress?: (percent: number) => void,
  signal?: AbortSignal,
  envIntensityScale = 1.0
): Promise<LoadedKairosAsset> {
  if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  const { buffer, cacheHit } = await fetchGlbArrayBuffer(onProgress);
  if (!cachedGlbSha256) {
    cachedGlbSha256 = await computeSha256Hex(buffer);
  }
  const computedSha256 = cachedGlbSha256;
  if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  const loader = new GLTFLoader();

  // Pass a detached copy slice so multiple route remounts can safely parse & dispose GPUs
  const parseBuffer = buffer.slice(0);
  const gltf: GLTF = await new Promise((resolve, reject) => {
    loader.parse(parseBuffer, "/models/", resolve, (err) => {
      reject(err instanceof Error ? err : new Error("Failed to parse KAIROS 3D GLB model."));
    });
  });

  if (signal?.aborted) {
    disposeKairosModel(gltf.scene);
    throw new DOMException("Aborted", "AbortError");
  }

  const root = gltf.scene;
  const nodeMap = new Map<string, THREE.Object3D>();
  const foundMeshNodeNames = new Set<string>();
  const uniqueMaterials = new Set<string>();

  const materialSummary = enhanceKairosModelMaterials(root, envIntensityScale);

  let primitiveCount = 0;
  let triangleCount = 0;

  root.traverse((obj) => {
    if (
      obj !== root &&
      obj.name &&
      (obj instanceof THREE.Mesh || obj.children.some((c) => c instanceof THREE.Mesh))
    ) {
      if (!(obj.parent instanceof THREE.Group && obj.parent !== root && nodeMap.has(obj.parent.name))) {
        nodeMap.set(obj.name, obj);
        foundMeshNodeNames.add(obj.name);
      }
    }

    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      primitiveCount += 1;

      const geom = obj.geometry;
      if (geom.index) {
        triangleCount += Math.floor(geom.index.count / 3);
      } else if (geom.attributes.position) {
        triangleCount += Math.floor(geom.attributes.position.count / 3);
      }

      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        if (!mat) continue;
        if (mat.name) uniqueMaterials.add(mat.name);
      }
    }
  });

  const expectedSet = new Set(KAIROS_EXPECTED_NODE_NAMES);
  const missingNodes = KAIROS_EXPECTED_NODE_NAMES.filter((n) => !foundMeshNodeNames.has(n));
  const extraNodes = Array.from(foundMeshNodeNames).filter((n) => {
    if (expectedSet.has(n)) return false;
    if (n === "KAIROS_P2_CABLE_SUPPORTS" && nodeMap.get(n)?.parent?.name === "KAIROS_MAIN_ENCLOSURE") {
      return false;
    }
    return true;
  });

  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  box.getSize(size);

  const pcbNode = nodeMap.get("KAIROS_MAIN_PCB");
  let pcbPrimitiveCount = 0;
  let pcbDimensionsMm: { width: number; depth: number; height: number } | undefined;
  if (pcbNode) {
    pcbNode.traverse((child) => {
      if (child instanceof THREE.Mesh) pcbPrimitiveCount += 1;
    });
    const pcbBox = new THREE.Box3().setFromObject(pcbNode);
    const pcbSize = new THREE.Vector3();
    pcbBox.getSize(pcbSize);
    pcbDimensionsMm = {
      width: Math.round(pcbSize.x * 10000) / 10,
      depth: Math.round(pcbSize.z * 10000) / 10,
      height: Math.round(pcbSize.y * 10000) / 10,
    };
  }

  const stats: KairosLoadStats = {
    meshNodeCount: foundMeshNodeNames.size,
    expectedNodeCount: KAIROS_EXPECTED_NODE_COUNT,
    missingNodes,
    extraNodes,
    materialCount: uniqueMaterials.size,
    primitiveCount,
    triangleCount,
    dimensionsMm: {
      width: Math.round(size.x * 10000) / 10,
      height: Math.round(size.y * 10000) / 10,
      depth: Math.round(size.z * 10000) / 10,
    },
    allNodesVerified:
      missingNodes.length === 0 &&
      extraNodes.length === 0,
    loadedUrl: KAIROS_MODEL_PATH,
    loadedBytes: buffer.byteLength,
    computedSha256,
    sha256Verified: computedSha256 === KAIROS_EXPECTED_SHA256,
    pcbPrimitiveCount,
    pcbDimensionsMm,
  };

  onProgress?.(100);
  return { root, stats, nodeMap, materialSummary, cacheHit };
}

/**
 * Resolves the owning named KAIROS_* hardware component for a raycasted Mesh.
 */
export function resolveKairosComponentName(
  hit: THREE.Object3D,
  nodeMap: Map<string, THREE.Object3D>
): string | null {
  let cur: THREE.Object3D | null = hit;
  while (cur) {
    if (cur.name && nodeMap.has(cur.name)) {
      return cur.name;
    }
    cur = cur.parent;
  }
  return null;
}

/**
 * Releases all Three.js GPU geometries, materials, and textures owned by the loaded model.
 */
export function disposeKairosModel(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      if (obj.geometry) geometries.add(obj.geometry);
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (m) materials.add(m);
      }
    }
  });

  for (const geom of geometries) {
    geom.dispose();
  }
  for (const mat of materials) {
    for (const val of Object.values(mat)) {
      if (val instanceof THREE.Texture) {
        val.dispose();
      }
    }
    mat.dispose();
  }
}
