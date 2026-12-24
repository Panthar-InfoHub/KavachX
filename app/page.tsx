import Faq from "@/components/faq";
import CTA from "@/components/cta";
import { KairosExperience } from "@/components/home/KairosExperience";
import { KairosHomepageShowcase } from "@/components/home/KairosHomepageShowcase";
import { ProductEcosystem } from "@/components/home/ProductEcosystem";
import { PremiumHero } from "@/components/home/PremiumHero";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KavachX | Two Products. One Safety Ecosystem.",
  description: "Discover Suraksha Kavach personal safety and KAIROS AI edge intelligence for real-world safety across homes, businesses and communities.",
  keywords: [
    "KavachX",
    "Suraksha Kavach",
    "KAIROS AI edge box",
    "personal safety app India",
    "AI-powered CCTV monitoring",
  ],
  openGraph: {
    title: "KavachX | Two Products. One Safety Ecosystem.",
    description: "Personal protection on the move. Intelligent monitoring when you're away.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "KavachX | Safety, intelligently connected",
    description: "Explore Suraksha Kavach and KAIROS from KavachX.",
  },
};

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "KavachX",
    "url": "https://kavachx.io",
    "logo": "https://kavachx.io/images/logo.png",
    "description": "KavachX provides personal safety through Suraksha Kavach and AI edge intelligence through KAIROS.",
    "sameAs": [],
  };

  return (
    <>
      <SchemaMarkup schema={schema} />
      <PremiumHero />
      <KairosHomepageShowcase />
      <ProductEcosystem />
      <KairosExperience />
      <Faq />
      <CTA />
    </>
  );
}
