export const KAIROS_MODEL_VERSION = "536245c0";
export const KAIROS_EXPECTED_SHA256 =
  "536245c045b41fc5b52e1246c639b337a30fd3a081e601474089081f2654df3b";
export const KAIROS_MODEL_PATH = `/models/kairos_edge_box.glb?v=${KAIROS_MODEL_VERSION}`;

export const KAIROS_EXPECTED_NODE_COUNT = 89;

export const KAIROS_DIMENSIONS_MM = {
  width: 120,
  depth: 120,
  height: 55,
} as const;

export const KAIROS_DIMENSIONS_METRES = {
  width: 0.12,
  depth: 0.12,
  height: 0.055,
} as const;

export const KAIROS_CAMERA_DEFAULT = {
  fov: 38,
  near: 0.005,
  far: 5.0,
  // Balanced three-quarter perspective in Y-up glTF coordinates (metres)
  position: [0.165, 0.108, 0.178] as const,
  target: [0, 0.018, 0] as const,
  minDistance: 0.155,
  maxDistance: 0.62,
  minPolarAngle: 0.14,
  maxPolarAngle: Math.PI * 0.88,
} as const;

export const KAIROS_STUDIO_THEME = {
  backgroundHex: 0x090b10,
  ambientEnvIntensity: 0.45,
} as const;

/**
 * Exact 89 hardware mesh node names verified in kairos_edge_box.glb (Stage 5B).
 * Preserved individually without mesh merging for future Stage 6B animations.
 */
export const KAIROS_EXPECTED_NODE_NAMES: readonly string[] = [
  "KAIROS_AUX_CABLE_01",
  "KAIROS_AUX_CABLE_02",
  "KAIROS_AUX_CONN_01_END",
  "KAIROS_AUX_CONN_01_PCB",
  "KAIROS_AUX_CONN_02_END",
  "KAIROS_AUX_CONN_02_PCB",
  "KAIROS_BOTTOM_PANEL",
  "KAIROS_BOTTOM_SCREW_FL",
  "KAIROS_BOTTOM_SCREW_FR",
  "KAIROS_BOTTOM_SCREW_RL",
  "KAIROS_BOTTOM_SCREW_RR",
  "KAIROS_CONN_DC_BARREL",
  "KAIROS_CONN_FPC_LEFT",
  "KAIROS_CONN_FPC_RIGHT",
  "KAIROS_CONN_GPIO_HEADER",
  "KAIROS_CONN_HDMI",
  "KAIROS_CONN_HDR_AUX_1",
  "KAIROS_CONN_HDR_AUX_2",
  "KAIROS_CONN_JST_1",
  "KAIROS_CONN_JST_2",
  "KAIROS_CONN_RJ45",
  "KAIROS_CONN_SMA_1",
  "KAIROS_CONN_SMA_2",
  "KAIROS_CONN_USB_A_DUAL_1",
  "KAIROS_CONN_USB_A_DUAL_2",
  "KAIROS_CONN_USB_C",
  "KAIROS_COOLING_HEATSINK",
  "KAIROS_FPC_CABLE_LEFT",
  "KAIROS_FPC_CABLE_RIGHT",
  "KAIROS_FPC_CONN_LEFT_END",
  "KAIROS_FPC_CONN_LEFT_START",
  "KAIROS_FPC_CONN_RIGHT_END",
  "KAIROS_FPC_CONN_RIGHT_START",
  "KAIROS_HEATSINK_CONTACT_BLOCK",
  "KAIROS_HEATSINK_FINS",
  "KAIROS_HEATSINK_SCREW_FL",
  "KAIROS_HEATSINK_SCREW_FR",
  "KAIROS_HEATSINK_SCREW_RL",
  "KAIROS_HEATSINK_SCREW_RR",
  "KAIROS_HEATSINK_STANDOFF_FL",
  "KAIROS_HEATSINK_STANDOFF_FR",
  "KAIROS_HEATSINK_STANDOFF_RL",
  "KAIROS_HEATSINK_STANDOFF_RR",
  "KAIROS_HEATSINK_THERMAL_PAD",
  "KAIROS_IC_DRAM_1",
  "KAIROS_IC_DRAM_2",
  "KAIROS_IC_EMMC_STORAGE",
  "KAIROS_IC_ETH_PHY",
  "KAIROS_IC_HDMI_BRIDGE",
  "KAIROS_IC_PMIC_MAIN",
  "KAIROS_IC_SOC_PROCESSOR",
  "KAIROS_IC_USB_CONTROLLER",
  "KAIROS_IO_BRACKET",
  "KAIROS_IO_DC",
  "KAIROS_IO_FASTENERS",
  "KAIROS_IO_HDMI",
  "KAIROS_IO_RJ45",
  "KAIROS_IO_USB_A_01",
  "KAIROS_IO_USB_A_02",
  "KAIROS_IO_USB_C",
  "KAIROS_MAIN_ENCLOSURE",
  "KAIROS_MAIN_PCB",
  "KAIROS_MOD_NFC_MODULE",
  "KAIROS_MOD_RF_SHIELD_LARGE",
  "KAIROS_MOD_RF_SHIELD_SMALL",
  "KAIROS_PCB_SCREW_FL",
  "KAIROS_PCB_SCREW_FR",
  "KAIROS_PCB_SCREW_RL",
  "KAIROS_PCB_SCREW_RR",
  "KAIROS_POWER_CABLE",
  "KAIROS_POWER_CONN_END",
  "KAIROS_POWER_CONN_PCB",
  "KAIROS_PWR_INDUCTOR_1",
  "KAIROS_PWR_INDUCTOR_2",
  "KAIROS_RUBBER_FOOT_FL",
  "KAIROS_RUBBER_FOOT_FR",
  "KAIROS_RUBBER_FOOT_RL",
  "KAIROS_RUBBER_FOOT_RR",
  "KAIROS_TOP_COVER",
  "KAIROS_TOP_SCREW_FL",
  "KAIROS_TOP_SCREW_FR",
  "KAIROS_TOP_SCREW_RL",
  "KAIROS_TOP_SCREW_RR",
  "KAIROS_WIFI_ADHESIVE_PAD_01",
  "KAIROS_WIFI_ADHESIVE_PAD_02",
  "KAIROS_WIFI_ANTENNA_01",
  "KAIROS_WIFI_ANTENNA_02",
  "KAIROS_WIFI_UFL_01",
  "KAIROS_WIFI_UFL_02",
];

export interface KairosLoadStats {
  meshNodeCount: number;
  expectedNodeCount: number;
  missingNodes: string[];
  extraNodes: string[];
  materialCount: number;
  primitiveCount: number;
  triangleCount: number;
  dimensionsMm: {
    width: number;
    height: number;
    depth: number;
  };
  allNodesVerified: boolean;
  loadedUrl?: string;
  loadedBytes?: number;
  computedSha256?: string;
  sha256Verified?: boolean;
  pcbPrimitiveCount?: number;
  pcbDimensionsMm?: {
    width: number;
    depth: number;
    height: number;
  };
}

export interface KairosComponentSelection {
  name: string;
  materials: string[];
  triangles: number;
}

