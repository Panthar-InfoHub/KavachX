import Image from "next/image";
import { ProductFeatureTag } from "./ProductFeatureTag";
import { ProductShowcase } from "./ProductShowcase";

export function KairosShowcase() {
  return (
    <ProductShowcase
      category="INTELLIGENT MONITORING"
      number="02"
      fadeTone="white"
    >
      {/* Hardware visual centered inside showcase */}
      <div className="pointer-events-none absolute left-[18%] top-[19%] z-10 h-[66%] w-[66%]">
        <Image
          src="/KAIROS hardware image.png"
          alt="KAIROS AI edge intelligence hardware device"
          fill
          unoptimized
          sizes="(max-width: 1024px) 62vw, 400px"
          className="object-contain object-center drop-shadow-[0_18px_28px_rgba(16,26,44,0.16)]"
        />
      </div>

      {/* Floating tags anchored relative to the KAIROS showcase */}
      <ProductFeatureTag
        label="Edge AI"
        variant="purple"
        pointer="top-right"
        className="left-[7.5%] top-[50.5%]"
      />
      <ProductFeatureTag
        label="Existing Cameras"
        variant="green"
        pointer="bottom-left"
        className="left-[72.7%] top-[19.4%]"
      />
      <ProductFeatureTag
        label="Safety Monitoring"
        variant="amber"
        pointer="top-left"
        className="left-[69.9%] top-[73.7%]"
      />
    </ProductShowcase>
  );
}

