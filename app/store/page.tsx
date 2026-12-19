import type { Metadata } from "next";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import { StoreHero } from "@/components/store/store-hero";
import { EmptyCatalogue } from "@/components/store/empty-catalogue";
import { StoreAssuranceStrip } from "@/components/store/store-assurance-strip";

export const metadata: Metadata = {
  title: {
    absolute: "KavachX Store | Official Smart Safety Devices",
  },
  description:
    "Explore the official KavachX Store. Discover upcoming intelligent safety and security devices designed for smarter protection.",
  keywords: [
    "KavachX Store",
    "KavachX devices",
    "smart safety devices",
    "intelligent security hardware",
    "KAIROS AI edge box",
    "KavachX hardware",
  ],
  openGraph: {
    title: "KavachX Store | Official Smart Safety Devices",
    description:
      "Explore the official KavachX Store. Discover upcoming intelligent safety and security devices designed for smarter protection.",
    url: "https://kavachx.io/store",
    type: "website",
    siteName: "KavachX",
  },
  twitter: {
    card: "summary_large_image",
    title: "KavachX Store | Official Smart Safety Devices",
    description:
      "Explore the official KavachX Store. Discover upcoming intelligent safety and security devices designed for smarter protection.",
  },
  alternates: {
    canonical: "https://kavachx.io/store",
  },
};

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "KavachX Store | Official Smart Safety Devices",
  description:
    "Explore the official KavachX Store. Discover upcoming intelligent safety and security devices designed for smarter protection.",
  url: "https://kavachx.io/store",
  isPartOf: {
    "@type": "WebSite",
    name: "KavachX",
    url: "https://kavachx.io",
  },
  publisher: {
    "@type": "Organization",
    name: "KavachX",
    url: "https://kavachx.io",
    logo: "https://kavachx.io/images/logo.png",
  },
};

export default function StorePage() {
  return (
    <div className="relative w-full bg-[#fdfdfd] text-slate-950 font-sans overflow-x-clip pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8">
      <SchemaMarkup schema={storeSchema} />
      <StoreHero />
      <EmptyCatalogue />
      <StoreAssuranceStrip />
    </div>
  );
}

