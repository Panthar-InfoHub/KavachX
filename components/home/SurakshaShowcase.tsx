import Image from "next/image";
import { ProductFeatureTag } from "./ProductFeatureTag";
import { ProductShowcase } from "./ProductShowcase";

export function SurakshaShowcase() {
  return (
    <ProductShowcase
      category="PERSONAL SAFETY"
      number="01"
      fadeTone="ice"
    >
      {/* Three app screens centered inside showcase */}
      <div className="pointer-events-none absolute left-[22.35%] top-[10.75%] z-10 h-[75.82%] w-[55.31%]">
        <Image
          src="/Suraksha Kavach · three app screens.svg"
          alt="Suraksha Kavach personal safety app showing SOS, live map, and voice command screens"
          fill
          unoptimized
          sizes="(max-width: 1024px) 55vw, 340px"
          className="object-contain object-center drop-shadow-[0_12px_20px_rgba(17,41,82,0.12)]"
        />
      </div>

      {/* Floating tags anchored relative to the Suraksha Kavach showcase */}
      <ProductFeatureTag
        label="In-App SOS"
        variant="purple"
        pointer="top-right"
        className="left-[7.65%] top-[51.64%]"
      />
      <ProductFeatureTag
        label="Drive Detection"
        variant="green"
        pointer="bottom-left"
        className="left-[60.4%] top-[5.5%]"
      />
      <ProductFeatureTag
        label="Voice Command"
        variant="amber"
        pointer="top-left"
        className="left-[74.7%] top-[65.07%]"
      />
    </ProductShowcase>
  );
}

