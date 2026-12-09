import type { Metadata } from "next";
import DeleteAccountForm from "@/components/delete-account-form";
import { SchemaMarkup } from "@/components/seo/schema-markup";

export const metadata: Metadata = {
  title: "Delete Account",
  description:
    "Request deletion of your KavachX account and associated personal information.",
  openGraph: {
    title: "Delete Account | KavachX",
    description:
      "Request deletion of your KavachX account and associated personal information.",
    url: "https://kavachx.io/delete-account",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Delete Account | KavachX",
    description:
      "Request deletion of your KavachX account and associated personal information.",
  },
  alternates: {
    canonical: "https://kavachx.io/delete-account",
  },
};

export default function DeleteAccountPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Delete Account | KavachX",
    description:
      "Request deletion of your KavachX account and associated personal information.",
    url: "https://kavachx.io/delete-account",
    mainEntity: {
      "@type": "Organization",
      name: "KavachX",
      url: "https://kavachx.io",
      logo: "https://kavachx.io/images/logo.png",
    },
  };

  return (
    <main className="min-h-screen pt-24 bg-white">
      <SchemaMarkup schema={schema} />
      <DeleteAccountForm />
    </main>
  );
}

