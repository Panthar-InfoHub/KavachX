import type { Metadata } from "next";
import { InvestorsPage as InvestorsView } from "@/components/investors/InvestorsPage";
import { SchemaMarkup } from "@/components/seo/schema-markup";

export const metadata: Metadata = {
  title: "Investors",
  description:
    "Strong partnerships and a shared vision for intelligent safety infrastructure. Learn about KavachX's investor backing, strategic principles, and long-term mission.",
  keywords: [
    "KavachX investors",
    "AI security infrastructure investment",
    "intelligent safety partnerships",
    "KavachX investor relations",
    "edge AI safety",
  ],
  openGraph: {
    title: "Investors | KavachX",
    description:
      "KavachX is building intelligent safety infrastructure through AI-powered monitoring, real-time threat detection and privacy-first technology.",
    url: "https://kavachx.io/investors",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Investors | KavachX",
    description:
      "Strong partnerships. Shared vision. A safer, smarter future with KavachX.",
  },
  alternates: {
    canonical: "https://kavachx.io/investors",
  },
};

export default function InvestorsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Investors | KavachX",
    description:
      "KavachX is building intelligent safety infrastructure through AI-powered monitoring, real-time threat detection and privacy-first technology.",
    url: "https://kavachx.io/investors",
    publisher: {
      "@type": "Organization",
      name: "KavachX",
      url: "https://kavachx.io",
      logo: "https://kavachx.io/images/logo.png",
    },
  };

  return (
    <>
      <SchemaMarkup schema={schema} />
      <InvestorsView />
    </>
  );
}

