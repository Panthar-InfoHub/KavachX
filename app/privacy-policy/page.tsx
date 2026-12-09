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
  title: "Privacy Policy",
  description:
    "Learn how KavachX collects, uses, stores and protects personal information.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy | KavachX",
    description:
      "Learn how KavachX collects, uses, stores and protects personal information.",
    url: "https://kavachx.io/privacy-policy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | KavachX",
    description:
      "Learn how KavachX collects, uses, stores and protects personal information.",
  },
  alternates: {
    canonical: "https://kavachx.io/privacy-policy",
  },
};

const PRIVACY_TOC: LegalTocItem[] = [
  { id: "introduction", title: "1. Introduction" },
  { id: "information-we-collect", title: "2. Information We Collect" },
  { id: "how-we-use-information", title: "3. How We Use Your Information" },
  { id: "cookies-and-tracking", title: "4. Cookies and Tracking Technologies" },
  { id: "data-sharing", title: "5. Data Sharing and Third-Party Services" },
  { id: "data-storage-and-security", title: "6. Data Storage and Security" },
  { id: "data-retention", title: "7. Data Retention" },
  { id: "your-privacy-rights", title: "8. Your Privacy Rights" },
  { id: "account-deletion", title: "9. Account Deletion" },
  { id: "childrens-privacy", title: "10. Children's Privacy" },
  {
    id: "international-transfers",
    title: "11. International Data Transfers",
  },
  { id: "changes-to-policy", title: "12. Changes to This Policy" },
  { id: "contact-us", title: "13. Contact Us" },
];

export default function PrivacyPolicyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | KavachX",
    description:
      "Learn how KavachX collects, uses, stores and protects personal information.",
    url: "https://kavachx.io/privacy-policy",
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
        eyebrow="LEGAL & PRIVACY"
        title="Privacy Policy"
        description="Your privacy matters to us. Learn how KavachX collects, uses, protects and manages your information."
        effectiveDate={LEGAL_DATES.effectiveDate}
        lastUpdatedDate={LEGAL_DATES.lastUpdatedDate}
        toc={PRIVACY_TOC}
        crossLink={{
          label: "Read Terms & Conditions",
          href: "/terms-and-conditions",
          description: "Review the terms governing access to KavachX.",
        }}
      >
        <LegalSection id="introduction" title="1. Introduction">
          <p>
            {LEGAL_COMPANY_INFO.brandName} ({LEGAL_COMPANY_INFO.entityName},
            registered at{" "}
            <LegalConfirmationTag
              label={LEGAL_COMPANY_INFO.registeredAddress}
            />
            ) builds intelligent safety infrastructure, including the KAIROS AI
            edge monitoring solution and Suraksha Kavach safety tools.
          </p>
          <p>
            This Privacy Policy explains what information is collected through
            our website (
            <span className="font-mono text-sm">
              {LEGAL_COMPANY_INFO.websiteUrl}
            </span>
            ) and related web forms, how that information is used and protected,
            and the choices available to you.
          </p>
          <p>
            This policy applies to visitors, prospective customers, vendor
            applicants, and individuals submitting enquiries or account
            management requests on our website.
          </p>
        </LegalSection>

        <LegalSection
          id="information-we-collect"
          title="2. Information We Collect"
        >
          <p>
            We collect only the information you actively submit through our
            website forms and limited technical/analytics data generated when
            you browse our site:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Contact Form Information:</strong> When you submit an
              enquiry via{" "}
              <Link
                href="/contact"
                className="text-cyan-700 underline underline-offset-4"
              >
                /contact
              </Link>{" "}
              or our homepage/achievements contact forms, we collect your name,
              email address, optional phone number, and message content.
            </li>
            <li>
              <strong>KAIROS Pre-Booking &amp; Early Access Information:</strong>{" "}
              When you submit a pre-booking request, we collect your full name,
              phone number, email address, property or business type, camera
              count, selected detection features, primary interest, and
              deployment timeline.
            </li>
            <li>
              <strong>Vendor Registration Information:</strong> When you apply
              through our vendor partner form, we collect contact person name,
              designation, company name, phone number, business email, business
              type, city, state, districts, distributed products, customer
              profile, monthly customer count, partnership type, interested
              solutions, and business overview.
            </li>
            <li>
              <strong>Account &amp; Deletion Request Information:</strong> Our
              public website currently uses authentication solely for internal
              administrative access (email and credential records managed via
              Better Auth). If you submit an account deletion request at{" "}
              <Link
                href="/delete-account"
                className="text-cyan-700 underline underline-offset-4"
              >
                /delete-account
              </Link>
              , we collect your full name, registered email address, account
              type, selected deletion reason, optional additional feedback, and
              confirmation status. If you are signed into an active session
              matching the submitted email, your session user identifier is
              associated on the server.
            </li>
            <li>
              <strong>Technical &amp; Security Metadata:</strong> To protect
              forms against automated abuse and rate-limit deletion requests,
              our server computes one-way SHA-256 hashes of client IP headers
              and normalized email addresses transiently in memory.
            </li>
            <li>
              <strong>Website Usage &amp; Analytics Information:</strong> When
              analytics integrations are enabled, non-personally identifiable
              interaction events (such as page views, CTA clicks, FAQ toggles,
              blog card selections, and form submission status outcomes without
              raw form inputs) are dispatched to configured analytics providers.
            </li>
          </ul>
        </LegalSection>

        <LegalSection
          id="how-we-use-information"
          title="3. How We Use Your Information"
        >
          <p>We use the information collected for the following purposes:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Providing Services &amp; Product Access:</strong>{" "}
              Processing KAIROS pre-booking waitlist requests and vendor
              partnership applications.
            </li>
            <li>
              <strong>Responding to Enquiries:</strong> Reviewing messages sent
              through our contact forms and sending email confirmations and
              replies.
            </li>
            <li>
              <strong>Account Management &amp; Deletion Review:</strong>{" "}
              Verifying email ownership and reviewing account deletion requests.
            </li>
            <li>
              <strong>Security &amp; Fraud Prevention:</strong> Applying rate
              limits, honeypot bot checks, input validation, and audit logging
              on sensitive requests.
            </li>
            <li>
              <strong>Website Performance &amp; Improvement:</strong>{" "}
              Understanding aggregate navigation patterns and diagnosing form
              errors.
            </li>
            <li>
              <strong>Communication &amp; Support:</strong> Sending
              transactional confirmation emails related to your submissions.
            </li>
          </ul>
        </LegalSection>

        <LegalSection
          id="cookies-and-tracking"
          title="4. Cookies and Tracking Technologies"
        >
          <p>
            Our website uses session cookies and third-party tracking scripts
            where configured by environment settings:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Authentication Cookies:</strong> Better Auth sets
              essential session cookies for authenticated administrative users.
            </li>
            <li>
              <strong>Google Analytics 4 (GA4):</strong> Loaded via{" "}
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                @next/third-parties/google
              </code>{" "}
              when a GA4 measurement ID is configured, to measure page views
              and non-PII user interactions.
            </li>
            <li>
              <strong>Microsoft Clarity:</strong> Loaded to analyze aggregate
              session interaction heatmaps, replays (with sensitive inputs
              masked), and custom non-PII event markers.
            </li>
            <li>
              <strong>Meta (Facebook) Pixel:</strong> Loaded when a Meta Pixel
              ID is configured, to record page views and non-PII conversion
              events.
            </li>
          </ul>
          <p>
            <strong>Controls &amp; Consent Notice:</strong> You can restrict or
            delete cookies and block third-party tracking scripts using your
            browser settings or privacy extensions. Note that this website does
            not currently present a dedicated cookie consent banner;{" "}
            <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Regional Cookie Consent / Opt-In Requirements]" />
            .
          </p>
        </LegalSection>

        <LegalSection
          id="data-sharing"
          title="5. Data Sharing and Third-Party Services"
        >
          <p>
            We do not sell your personal information. Information submitted
            through our website may be processed by the following service
            providers strictly to operate the platform:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Database Infrastructure:</strong> MongoDB stores contact
              inquiries, pre-bookings, vendor registrations, blog content,
              authentication records, and account deletion requests.
            </li>
            <li>
              <strong>Email Delivery Providers:</strong> Nodemailer dispatches
              transactional admin notifications and user confirmation emails via
              the configured SMTP or Gmail mail server.
            </li>
            <li>
              <strong>Media &amp; Asset Delivery:</strong> Cloudinary hosts
              media assets used across the website and CMS.
            </li>
            <li>
              <strong>Analytics Providers:</strong> Google Analytics 4,
              Microsoft Clarity, and Meta Pixel receive non-PII usage telemetry
              when enabled.
            </li>
            <li>
              <strong>Hosting Provider:</strong>{" "}
              <LegalConfirmationTag
                label={LEGAL_COMPANY_INFO.hostingProvider}
              />
            </li>
          </ul>
          <p>
            We may also disclose information where required to comply with a
            valid legal obligation or lawful governmental request{" "}
            <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Legal Disclosure Scope]" />
            .
          </p>
        </LegalSection>

        <LegalSection
          id="data-storage-and-security"
          title="6. Data Storage and Security"
        >
          <p>
            Submitted records are stored in MongoDB databases accessed from
            server-side Next.js routes and Server Actions. Implemented technical
            safeguards include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Server-side input validation and HTML escaping prior to rendering
              email notifications.
            </li>
            <li>
              Role-restricted administrative access checks verifying active
              sessions against configured administrator credentials.
            </li>
            <li>
              HMAC-SHA256 signed verification tokens with constant-time
              signature checks for unauthenticated account deletion email
              verification, without persisting raw tokens in the request
              document.
            </li>
            <li>
              In-memory sliding-window rate limiting on account deletion
              submissions.
            </li>
          </ul>
          <p>
            No method of electronic transmission or storage is completely
            infallible. While we apply reasonable administrative and technical
            safeguards, we do not warrant or guarantee absolute security, nor do
            we claim third-party security certifications unless explicitly
            documented and verified.
          </p>
        </LegalSection>

        <LegalSection id="data-retention" title="7. Data Retention">
          <p>
            We retain submitted information only for as long as needed for the
            purpose for which it was collected, administrative review, or legal
            compliance:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Contact Enquiries &amp; Lead Submissions:</strong>{" "}
              <LegalConfirmationTag
                label={LEGAL_COMPANY_INFO.retentionPeriods}
              />
            </li>
            <li>
              <strong>Account &amp; Deletion Requests:</strong> Deletion
              request records and audit logs are retained to track verification,
              administrative review, and completion history{" "}
              <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Deletion Audit Log Retention Duration]" />
              .
            </li>
            <li>
              <strong>Legally Required Retention:</strong> Certain records may
              be retained where required under applicable tax, corporate, or
              regulatory laws{" "}
              <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Statutory Retention Obligations]" />
              .
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="your-privacy-rights" title="8. Your Privacy Rights">
          <p>
            Depending on the laws applicable in your jurisdiction, you may have
            the right to request:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Access to personal information we hold about you.</li>
            <li>Correction of inaccurate or incomplete personal details.</li>
            <li>Deletion of your account and eligible associated data.</li>
            <li>
              Withdrawal of consent where processing relies on consent, or
              objection to specific communications.
            </li>
          </ul>
          <p>
            <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Applicable Statutory Privacy Frameworks & Response Timelines]" />
          </p>
        </LegalSection>

        <LegalSection id="account-deletion" title="9. Account Deletion">
          <p>
            You can submit a formal account deletion request at any time via{" "}
            <Link
              href="/delete-account"
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              /delete-account
            </Link>
            .
          </p>
          <p>
            To protect accounts from unauthorized deletion requests, submitting
            the form does <strong>not</strong> immediately delete an account.
            For unauthenticated requests, a verification link is sent to the
            registered email address to confirm ownership. Requests are then
            reviewed and require authorized administrative approval before any
            data removal is carried out.
          </p>
        </LegalSection>

        <LegalSection id="childrens-privacy" title="10. Children's Privacy">
          <p>
            Our website and enterprise/safety infrastructure offerings are not
            directed to children below the applicable legal age of digital
            consent.{" "}
            <LegalConfirmationTag label={LEGAL_COMPANY_INFO.minimumAge} />
          </p>
        </LegalSection>

        <LegalSection
          id="international-transfers"
          title="11. International Data Transfers"
        >
          <p>
            Because we use cloud-hosted database, email, media delivery, and
            analytics providers, information may be processed on servers located
            outside your local state or country.{" "}
            <LegalConfirmationTag label="[REQUIRES LEGAL CONFIRMATION – Primary Storage Region & Cross-Border Transfer Safeguards]" />
          </p>
        </LegalSection>

        <LegalSection id="changes-to-policy" title="12. Changes to This Policy">
          <p>
            We may update this Privacy Policy periodically to reflect changes in
            our website, technical integrations, or legal obligations. Any
            revisions will be posted on this page with an updated Effective Date
            and Last Updated Date.
          </p>
        </LegalSection>

        <LegalSection id="contact-us" title="13. Contact Us">
          <p>
            If you have questions about this Privacy Policy or wish to exercise
            a privacy right, please contact us:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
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
            <li>
              <strong>Privacy / Grievance Officer:</strong>{" "}
              <LegalConfirmationTag
                label={LEGAL_COMPANY_INFO.dataProtectionOfficer}
              />
            </li>
          </ul>
        </LegalSection>
      </LegalDocumentLayout>
    </main>
  );
}

