import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalConfirmationTag,
  LegalDocumentLayout,
  LegalSection,
} from "@/components/legal/legal-document-layout";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import {
  LEGAL_COMPANY_INFO,
  LEGAL_DATES,
  type LegalTocItem,
} from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms governing access to and use of KavachX services.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Terms & Conditions | KavachX",
    description:
      "Review the terms governing access to and use of KavachX services.",
    url: "https://kavachx.io/terms-and-conditions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | KavachX",
    description:
      "Review the terms governing access to and use of KavachX services.",
  },
  alternates: {
    canonical: "https://kavachx.io/terms-and-conditions",
  },
};

const TERMS_TOC: LegalTocItem[] = [
  { id: "acceptance-of-terms", title: "1. Acceptance of Terms" },
  { id: "about-kavachx", title: "2. About KavachX" },
  {
    id: "eligibility-and-responsibilities",
    title: "3. Eligibility and User Responsibilities",
  },
  {
    id: "account-registration-and-security",
    title: "4. Account Registration and Security",
  },
  { id: "services-and-technology", title: "5. Services and Technology" },
  { id: "acceptable-use-policy", title: "6. Acceptable Use Policy" },
  { id: "intellectual-property", title: "7. Intellectual Property" },
  { id: "privacy-and-personal-info", title: "8. Privacy and Personal Information" },
  { id: "third-party-services", title: "9. Third-Party Services" },
  { id: "availability-and-changes", title: "10. Service Availability and Changes" },
  { id: "warranties-and-disclaimers", title: "11. Warranties and Disclaimers" },
  { id: "limitation-of-liability", title: "12. Limitation of Liability" },
  { id: "indemnification", title: "13. Indemnification" },
  {
    id: "suspension-and-termination",
    title: "14. Suspension and Termination",
  },
  { id: "account-deletion", title: "15. Account Deletion" },
  {
    id: "governing-law-and-jurisdiction",
    title: "16. Governing Law and Jurisdiction",
  },
  { id: "changes-to-terms", title: "17. Changes to Terms" },
  { id: "contact-information", title: "18. Contact Information" },
];

export default function TermsAndConditionsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms & Conditions | KavachX",
    description:
      "Review the terms governing access to and use of KavachX services.",
    url: "https://kavachx.io/terms-and-conditions",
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

  return (
    <main>
      <SchemaMarkup schema={schema} />
      <LegalDocumentLayout
        eyebrow="LEGAL AGREEMENT"
        title="Terms & Conditions"
        description="Please read these terms carefully before accessing or using KavachX services."
        effectiveDate={LEGAL_DATES.effectiveDate}
        lastUpdatedDate={LEGAL_DATES.lastUpdatedDate}
        toc={TERMS_TOC}
        crossLink={{
          label: "Read Privacy Policy",
          href: "/privacy-policy",
          description: "Understand how KavachX handles your data.",
        }}
      >
        <LegalSection id="acceptance-of-terms" title="1. Acceptance of Terms">
          <p>
            By accessing or using the {LEGAL_COMPANY_INFO.brandName} website (
            <span className="font-mono text-sm">
              {LEGAL_COMPANY_INFO.websiteUrl}
            </span>
            ), submitting enquiries, pre-booking requests, vendor applications,
            or interacting with {LEGAL_COMPANY_INFO.brandName} products and
            services (collectively, the &ldquo;Services&rdquo;), you agree to
            be bound by these Terms &amp; Conditions.
          </p>
          <p>
            If you are accessing the Services on behalf of an organization or
            business entity, you represent that you have authority to bind that
            organization to these terms. If you do not agree with these terms,
            please discontinue use of the Services.
          </p>
        </LegalSection>

        <LegalSection id="about-kavachx" title="2. About KavachX">
          <p>
            {LEGAL_COMPANY_INFO.brandName} ({LEGAL_COMPANY_INFO.entityName},{" "}
            <LegalConfirmationTag
              label={LEGAL_COMPANY_INFO.registrationNumber}
            />
            ) develops intelligent safety infrastructure, including the KAIROS
            AI edge monitoring system for CCTV-enabled environments and the
            Suraksha Kavach safety platform.
          </p>
          <p>
            Additional commercial deployments, hardware purchases, or vendor
            partnerships may be governed by separate written agreements{" "}
            <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Master Commercial / Hardware Sale Terms Reference]" />
            .
          </p>
        </LegalSection>

        <LegalSection
          id="eligibility-and-responsibilities"
          title="3. Eligibility and User Responsibilities"
        >
          <p>
            To use the Services or submit requests on our website, you must
            meet applicable legal age and capacity requirements{" "}
            <LegalConfirmationTag label={LEGAL_COMPANY_INFO.minimumAge} />.
          </p>
          <p>You agree to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Provide accurate, complete, and current information in any contact
              enquiry, pre-booking form, vendor application, or account deletion
              request.
            </li>
            <li>
              Use the Services responsibly and only in compliance with
              applicable laws, regulations, and privacy obligations (including
              lawful CCTV and monitoring notices where applicable).
            </li>
          </ul>
        </LegalSection>

        <LegalSection
          id="account-registration-and-security"
          title="4. Account Registration and Security"
        >
          <p>
            Where account credentials or administrative access are issued for
            KavachX systems, users and administrators are responsible for
            maintaining the confidentiality of login credentials and restricting
            unauthorized access to devices and sessions.
          </p>
          <p>
            You agree to notify KavachX promptly via{" "}
            <Link
              href="/contact"
              className="text-cyan-700 underline underline-offset-4"
            >
              /contact
            </Link>{" "}
            or{" "}
            <a
              href={`mailto:${LEGAL_COMPANY_INFO.contactEmail}`}
              className="text-cyan-700 underline underline-offset-4"
            >
              {LEGAL_COMPANY_INFO.contactEmail}
            </a>{" "}
            if you suspect unauthorized access, credential compromise, or
            security misuse.
          </p>
        </LegalSection>

        <LegalSection
          id="services-and-technology"
          title="5. Services and Technology"
        >
          <p>
            KavachX builds safety and monitoring technologies described on our
            website, including:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>KAIROS AI Edge Box:</strong> Edge-based CCTV video
              analytics and real-time alert infrastructure designed to assist
              with detecting supported events such as fire, smoke, or intrusion
              incidents where configured and supported.
            </li>
            <li>
              <strong>Suraksha Kavach:</strong> Personal safety application
              capabilities described on our platform (such as SOS alerts, crash
              detection, voice-activated triggers, and location sharing),
              subject to release availability and supported mobile platforms.
            </li>
            <li>
              <strong>Web Portal &amp; Partner Workflows:</strong> Product
              information, editorial blogs, early-access pre-booking waitlists,
              and vendor partnership applications.
            </li>
          </ul>
          <p>
            AI-powered monitoring, alerts, and detection features operate as
            assistive safety tools and depend on hardware compatibility, camera
            placement, network conditions, power availability, lighting, and
            environmental factors. Submission of a waitlist or pre-booking form
            does not by itself create a binding hardware delivery guarantee{" "}
            <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Pre-Booking & Hardware Terms]" />
            .
          </p>
        </LegalSection>

        <LegalSection
          id="acceptable-use-policy"
          title="6. Acceptable Use Policy"
        >
          <p>You agree not to misuse the Services. Specifically, you must not:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Attempt to bypass authentication, rate limits, verification
              controls, or access administrative routes without authorization.
            </li>
            <li>
              Submit false, fraudulent, or third-party account deletion
              requests, spam, or automated bot payloads.
            </li>
            <li>
              Reverse engineer, disrupt, scrape, overload, or introduce
              malicious code into our website, APIs, or servers.
            </li>
            <li>
              Use KavachX surveillance or safety technologies for unlawful
              monitoring, harassment, or violation of third-party privacy rights.
            </li>
          </ul>
        </LegalSection>

        <LegalSection
          id="intellectual-property"
          title="7. Intellectual Property"
        >
          <p>
            All trademarks, logos, brand names (including KavachX, KAIROS, and
            Suraksha Kavach), website copy, visual designs, graphics, software
            code, and documentation displayed on the website are owned by or
            licensed to {LEGAL_COMPANY_INFO.entityName}.
          </p>
          <p>
            No portion of the website, branding, or underlying software may be
            copied, reproduced, redistributed, or commercially exploited without
            prior written authorization, except as permitted by applicable law.
          </p>
        </LegalSection>

        <LegalSection
          id="privacy-and-personal-info"
          title="8. Privacy and Personal Information"
        >
          <p>
            Your use of the website and submission of information through our
            forms is governed by our{" "}
            <Link
              href="/privacy-policy"
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            , which explains what data is collected, how it is processed, and
            the third-party services integrated into our website.
          </p>
        </LegalSection>

        <LegalSection id="third-party-services" title="9. Third-Party Services">
          <p>
            Our website integrates external providers (such as MongoDB for
            storage, Nodemailer/SMTP for email delivery, Cloudinary for media
            assets, and analytics tools including Google Analytics 4, Microsoft
            Clarity, and Meta Pixel where enabled) and links to external social
            channels.
          </p>
          <p>
            Third-party platforms are governed by their own terms and privacy
            policies. KavachX is not responsible for the independent practices
            or availability of third-party services outside our direct control.
          </p>
        </LegalSection>

        <LegalSection
          id="availability-and-changes"
          title="10. Service Availability and Changes"
        >
          <p>
            We may update, modify, suspend, or discontinue website features,
            product specifications, or pre-release descriptions at any time for
            maintenance, security updates, or operational improvements.
            Temporary interruptions may occur without prior notice.
          </p>
        </LegalSection>

        <LegalSection
          id="warranties-and-disclaimers"
          title="11. Warranties and Disclaimers"
        >
          <p>
            To the fullest extent permitted by applicable law, the website and
            its informational content are provided on an &ldquo;as is&rdquo; and
            &ldquo;as available&rdquo; basis.
          </p>
          <p>
            KavachX does not warrant uninterrupted, error-free, or latency-free
            operation, nor does it guarantee that AI-driven detection, alerts,
            or monitoring tools will detect every hazard, intrusion, or
            emergency or prevent injury, property damage, or loss. Safety
            systems must not be relied upon as a sole substitute for human
            oversight or emergency services.
          </p>
        </LegalSection>

        <LegalSection
          id="limitation-of-liability"
          title="12. Limitation of Liability"
        >
          <p>
            To the maximum extent permitted by applicable law,{" "}
            {LEGAL_COMPANY_INFO.entityName} and its directors, officers,
            employees, and partners shall not be liable for indirect,
            incidental, consequential, special, or punitive damages, or loss of
            data, revenue, or profits arising from your access to or inability to
            use the website or Services.
          </p>
          <p>
            Nothing in these terms excludes or limits liability that cannot
            lawfully be excluded or limited under applicable law.{" "}
            <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Statutory Liability Cap & Consumer Law Carve-Outs]" />
          </p>
        </LegalSection>

        <LegalSection id="indemnification" title="13. Indemnification">
          <p>
            To the extent permitted by applicable law, you agree to indemnify
            and hold harmless {LEGAL_COMPANY_INFO.entityName} from claims,
            damages, or expenses arising directly from your breach of these
            Terms &amp; Conditions, violation of applicable law, or misuse of
            the Services.
          </p>
        </LegalSection>

        <LegalSection
          id="suspension-and-termination"
          title="14. Suspension and Termination"
        >
          <p>
            We reserve the right to restrict, suspend, or terminate access to
            website features or pending requests if we reasonably believe a
            submission is fraudulent, abusive, violates the Acceptable Use
            Policy, or poses a security risk. Provisions concerning
            intellectual property, disclaimers, liability limitations, and
            governing law survive termination where applicable.
          </p>
        </LegalSection>

        <LegalSection id="account-deletion" title="15. Account Deletion">
          <p>
            Users who wish to request deletion of their account and associated
            personal data may submit a request through{" "}
            <Link
              href="/delete-account"
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              /delete-account
            </Link>
            .
          </p>
          <p>
            Submission of a deletion request initiates an ownership verification
            and administrative review workflow. Accounts are not deleted
            immediately upon form submission; unauthenticated requests require
            email ownership verification and authorized administrative approval
            prior to execution.
          </p>
        </LegalSection>

        <LegalSection
          id="governing-law-and-jurisdiction"
          title="16. Governing Law and Jurisdiction"
        >
          <p>
            These Terms &amp; Conditions shall be governed by and construed in
            accordance with{" "}
            <LegalConfirmationTag label={LEGAL_COMPANY_INFO.governingLaw} />, and
            disputes shall be subject to{" "}
            <LegalConfirmationTag label={LEGAL_COMPANY_INFO.jurisdiction} />.
          </p>
        </LegalSection>

        <LegalSection id="changes-to-terms" title="17. Changes to Terms">
          <p>
            We may revise these Terms &amp; Conditions from time to time. When
            updates are published, the Effective Date and Last Updated Date at
            the top of this page will be revised. Continued access to or use of
            the Services after updated terms become effective constitutes
            acceptance of the revised terms.
          </p>
        </LegalSection>

        <LegalSection id="contact-information" title="18. Contact Information">
          <p>
            For questions regarding these Terms &amp; Conditions, please contact
            us:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Entity:</strong> {LEGAL_COMPANY_INFO.entityName} (
              <LegalConfirmationTag
                label={LEGAL_COMPANY_INFO.registrationNumber}
              />
              )
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a
                href={`mailto:${LEGAL_COMPANY_INFO.contactEmail}`}
                className="text-cyan-700 underline underline-offset-4"
              >
                {LEGAL_COMPANY_INFO.contactEmail}
              </a>
            </li>
            <li>
              <strong>Online Contact Form:</strong>{" "}
              <Link
                href="/contact"
                className="text-cyan-700 underline underline-offset-4"
              >
                {LEGAL_COMPANY_INFO.websiteUrl}/contact
              </Link>
            </li>
            <li>
              <strong>Registered Address:</strong>{" "}
              <LegalConfirmationTag
                label={LEGAL_COMPANY_INFO.registeredAddress}
              />
            </li>
          </ul>
        </LegalSection>
      </LegalDocumentLayout>
    </main>
  );
}

