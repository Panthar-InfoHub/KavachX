"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";

const KairosViewer = dynamic(
  () => import("@/components/kairos-3d/KairosViewer").then((mod) => mod.KairosViewer),
  { ssr: false }
);

export function KairosHardwareVisual() {
  const [useViewer, setUseViewer] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[580px]">
      {!useViewer ? (
        <div className="group relative aspect-[3840/1850] w-full py-6 sm:py-8">
          <Image
            src="/kairos-edge-box-clean.png"
            alt="KAIROS AI Edge Box hardware"
            fill
            unoptimized
            sizes="(max-width: 768px) 92vw, 580px"
            className="pointer-events-none select-none object-contain object-center"
            priority={false}
          />
          <button
            type="button"
            onClick={() => setUseViewer(true)}
            className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-[#0a1831]/85 px-3.5 py-1.5 font-sans text-[11px] font-medium tracking-[0.06em] text-white/85 opacity-0 backdrop-blur-md transition-opacity duration-200 hover:bg-[#0a1831] hover:text-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 group-hover:opacity-100"
          >
            Interactive 3D
          </button>
        </div>
      ) : (
        <div className="relative aspect-[580/380] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050c1d]">
          <KairosViewer
            cameraMode="MANUAL"
            viewportClassName="h-full"
            showModeToggle={false}
          />
          <button
            type="button"
            onClick={() => setUseViewer(false)}
            className="absolute right-3 top-3 z-20 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-sans text-[11px] font-medium text-white backdrop-blur-md hover:bg-black"
          >
            Close 3D
          </button>
        </div>
      )}
    </div>
  );
}
