import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalDocumentLayout,
  LegalSection,
} from "@/components/legal/legal-document-layout";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import { LEGAL_COMPANY_INFO, type LegalTocItem } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how KavachX Private Limited collects, uses, stores and protects personal information for Kairos and our Services.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy | KavachX",
    description:
      "Learn how KavachX Private Limited collects, uses, stores and protects personal information for Kairos and our Services.",
    url: "https://kavachx.io/privacy-policy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | KavachX",
    description:
      "Learn how KavachX Private Limited collects, uses, stores and protects personal information for Kairos and our Services.",
  },
  alternates: {
    canonical: "https://kavachx.io/privacy-policy",
  },
};

const PRIVACY_TOC: LegalTocItem[] = [
  { id: "introduction", title: "1. Introduction" },
  { id: "definitions", title: "2. Definitions" },
  { id: "scope", title: "3. Scope" },
  { id: "information-we-collect", title: "4. Information We Collect" },
  { id: "video-data-and-events", title: "5. Video Data and Events" },
  { id: "how-we-use-information", title: "6. How We Use Information" },
  { id: "disclosure-of-information", title: "7. Disclosure of Information" },
  { id: "data-retention", title: "8. Data Retention" },
  { id: "account-deletion", title: "9. Account Deletion" },
  { id: "data-security", title: "10. Data Security" },
  { id: "your-rights", title: "11. Your Rights" },
  { id: "children", title: "12. Children" },
  {
    id: "cookies-and-similar-technologies",
    title: "13. Cookies and Similar Technologies",
  },
  { id: "changes-to-this-privacy-policy", title: "14. Changes to this Privacy Policy" },
  {
    id: "grievance-officer-and-contact",
    title: "15. Grievance Officer and Contact",
  },
  {
    id: "google-sign-in-and-google-user-data",
    title: "16. Google Sign-In and Google User Data",
  },
];

const DATA_RETENTION_ROWS = [
  {
    information: "Live Stream",
    retention: "Not retained",
  },
  {
    information: "Event clips, images and analysis results",
    retention: "Until deleted by the Customer or until the Account is deleted",
  },
  {
    information: "Account and profile information",
    retention: "While the Account remains open",
  },
  {
    information: "Support tickets",
    retention: "While the Account remains open",
  },
  {
    information: "Sign-in sessions",
    retention: "Until they expire or the user signs out",
  },
  {
    information:
      "Tax invoices, payment and billing records, and Vendor commission records",
    retention:
      "For the period required by applicable law, including after Account deletion",
  },
];

export default function PrivacyPolicyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | KavachX",
    description:
      "Learn how KavachX Private Limited collects, uses, stores and protects personal information for Kairos and our Services.",
    url: "https://kavachx.io/privacy-policy",
    isPartOf: {
      "@type": "WebSite",
      name: "KavachX",
      url: "https://kavachx.io",
    },
    publisher: {
      "@type": "Organization",
      name: "KavachX Private Limited",
      url: "https://kavachx.io",
      logo: "https://kavachx.io/images/logo.png",
    },
  };

  return (
    <main>
      <SchemaMarkup schema={schema} />
      <LegalDocumentLayout
        eyebrow="KAVACHX PRIVATE LIMITED"
        title="Privacy Policy"
        description="Your privacy matters to us. Learn how KavachX Private Limited collects, uses, stores, shares and protects information for Kairos and our Services."
        effectiveDate="9 December 2026"
        lastUpdatedDate="9 December 2026"
        toc={PRIVACY_TOC}
        showDraftNotice={false}
        crossLink={{
          label: "Read Terms & Conditions",
          href: "/terms-and-conditions",
          description: "Review the terms governing access to KavachX.",
        }}
      >
        <LegalSection id="introduction" title="1. Introduction">
          <p>
            KavachX Private Limited (&ldquo;KavachX&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;, &ldquo;our&rdquo;) provides Kairos, a camera
            monitoring product consisting of the EdgeBox device, the Kairos
            mobile and web applications, and the associated cloud services
            (together, the &ldquo;Services&rdquo;).
          </p>
          <p>
            This Privacy Policy describes the information we collect when you
            use the Services, how we use, store, share and protect it, how long
            we retain it, and the choices and rights available to you.
          </p>
          <p>
            By creating an account or otherwise using the Services, you
            acknowledge that you have read and understood this Privacy Policy.
          </p>
        </LegalSection>

        <LegalSection id="definitions" title="2. Definitions">
          <p>In this Privacy Policy:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>&ldquo;Account&rdquo;</strong> means a registered account
              on the Services.
            </li>
            <li>
              <strong>&ldquo;Customer&rdquo;</strong> means a person or business
              that owns or operates cameras connected to an EdgeBox, together
              with the members of that person&apos;s or business&apos;s team who
              are given access to the Account.
            </li>
            <li>
              <strong>&ldquo;EdgeBox&rdquo;</strong> means the device installed
              at the Customer&apos;s premises and connected to the
              Customer&apos;s cameras.
            </li>
            <li>
              <strong>&ldquo;Event&rdquo;</strong> means an incident detected by
              the EdgeBox, together with the short video clip and still image
              captured at that moment and the related detection results.
            </li>
            <li>
              <strong>&ldquo;Live Stream&rdquo;</strong> means the continuous
              video feed from a camera.
            </li>
            <li>
              <strong>&ldquo;Personal Information&rdquo;</strong> means any
              information that identifies, or can reasonably be used to
              identify, an individual.
            </li>
            <li>
              <strong>&ldquo;Vendor&rdquo;</strong> means an independent
              installer or reseller that sells, installs or supports the
              Services for Customers.
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="scope" title="3. Scope">
          <p>
            This Privacy Policy applies to Customers, Vendors and visitors to
            our website.
          </p>
          <p>
            The Customer decides where cameras are placed and who may appear in
            Event clips. The Customer is responsible for informing individuals
            who may be recorded and for using the Services lawfully, as set out
            in our Terms and Conditions.
          </p>
        </LegalSection>

        <LegalSection
          id="information-we-collect"
          title="4. Information We Collect"
        >
          <div className="space-y-4">
            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Information you provide
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Account information:</strong> name, email address and
                  phone number.
                </li>
                <li>
                  <strong>Billing information:</strong> business name, billing
                  name, billing state, address and, where applicable, GST
                  number.
                </li>
                <li>
                  <strong>Camera information:</strong> a camera name and the
                  camera&apos;s network address, which you enter so that the
                  EdgeBox can connect to your cameras. The network address is
                  stored in encrypted form and is displayed only in masked form.
                </li>
                <li>
                  <strong>Team information:</strong> the people you allow to
                  access your Account and their roles.
                </li>
                <li>
                  <strong>Support information:</strong> messages and tickets you
                  send to us.
                </li>
                <li>
                  <strong>Vendor information:</strong> for Vendors, company
                  name, legal name, PAN, GST number and address.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Information from the EdgeBox
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Device information:</strong> device identifier, model,
                  software version, connectivity status and health readings such
                  as temperature and load.
                </li>
                <li>
                  <strong>Event data:</strong> for each Event, a short video
                  clip, a still image, the time, the camera, the type of
                  incident and the verdict and summary produced by our AI
                  analysis.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Information collected automatically
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Sign-in information:</strong> IP address and device or
                  browser type, retained with your sign-in session for security
                  purposes.
                </li>
                <li>
                  <strong>Usage and error information:</strong> technical
                  information about how the applications are used and about
                  errors, together with your user identifier, collected through
                  analytics and error-monitoring tools. These tools do not
                  receive your video.
                </li>
                <li>
                  <strong>Alert preferences:</strong> your choice of
                  notification channels (push notification, SMS, WhatsApp) and
                  the numbers to be alerted.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Payment information
              </h3>
              <p>
                Payments are processed by Razorpay. Your card, UPI or bank
                details are provided directly to Razorpay and are not received
                or stored by us. We retain your billing details, the amounts
                charged, and the payment and subscription identifiers provided
                by Razorpay.
              </p>
            </div>
          </div>
        </LegalSection>

        <LegalSection
          id="video-data-and-events"
          title="5. Video Data and Events"
        >
          <p>
            <strong>Live Stream.</strong> The EdgeBox analyses the Live Stream
            on the device, within the Customer&apos;s premises. We do not
            record, store, transmit to our servers or use the Live Stream for
            any purpose.
          </p>
          <p>
            <strong>Events.</strong> The only video we store is the short clip
            and still image of an Event. These are uploaded only when the
            EdgeBox detects an Event, and are held in secure cloud storage so
            that the Customer can review them.
          </p>
          <p>
            <strong>AI analysis.</strong> Each Event is checked by our AI
            analysis service, which may use a third-party AI provider, to
            determine whether it is a genuine incident. The clip or image is
            provided for that analysis only. Events determined not to be genuine
            are ordinarily not shown to the Customer.
          </p>
          <p>
            <strong>Improving detection.</strong> We may use Event clips, images
            and analysis results within Kairos solely to verify and improve the
            accuracy of detection, including to reduce false alarms. We do not
            use them for advertising, we do not sell them, and we do not
            disclose them to other Customers.
          </p>
          <p>
            <strong>Access to Events.</strong> Event clips and images are
            accessible only to the members of the Customer&apos;s Account who
            are authorised to view them. Vendors cannot access Event clips or
            images. Authorised KavachX personnel may access an Event only where
            necessary to operate, secure or support the Services, or at the
            Customer&apos;s request.
          </p>
        </LegalSection>

        <LegalSection
          id="how-we-use-information"
          title="6. How We Use Information"
        >
          <p>We use Personal Information only to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              provide and operate the Services, including detecting and
              verifying incidents, sending alerts and maintaining devices;
            </li>
            <li>
              create and secure Accounts and send sign-in codes and service
              communications;
            </li>
            <li>
              bill Customers, issue invoices and comply with tax and accounting
              obligations;
            </li>
            <li>provide support and resolve problems;</li>
            <li>protect the Services against misuse and fraud;</li>
            <li>
              verify and improve the accuracy of detection as described in
              section 5 (Video Data and Events); and
            </li>
            <li>comply with applicable law.</li>
          </ul>
          <p>
            We do not use Personal Information for advertising, and we do not
            sell Personal Information.
          </p>
        </LegalSection>

        <LegalSection
          id="disclosure-of-information"
          title="7. Disclosure of Information"
        >
          <p>
            We do not sell Personal Information and we do not disclose it to any
            person except as set out in this section.
          </p>
          <p>
            <strong>Service providers.</strong> We engage third-party service
            providers to help us operate the Services. They process information
            on our behalf, under our instructions and only for that purpose.
            They include providers of:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              cloud hosting and database services (for example, Google Cloud);
            </li>
            <li>
              video storage and secure device connectivity (for example,
              Cloudflare);
            </li>
            <li>device messaging (for example, Amazon Web Services);</li>
            <li>payment processing (Razorpay);</li>
            <li>SMS, WhatsApp and email delivery (for example, MSG91);</li>
            <li>analytics and error monitoring (for example, PostHog); and</li>
            <li>AI analysis.</li>
          </ul>
          <p>
            <strong>Legal requirements.</strong> We may disclose information
            where required by law, by a court or by a government authority, or
            where necessary to protect our rights or the safety of any person.
          </p>
          <p>
            <strong>Business transfers.</strong> If KavachX is involved in a
            merger, acquisition or sale of assets, information may be
            transferred to the successor, which will be bound by this Privacy
            Policy.
          </p>
          <p>
            <strong>Transfers outside India.</strong> Some service providers may
            process information outside India.
          </p>
        </LegalSection>

        <LegalSection id="data-retention" title="8. Data Retention">
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 font-semibold text-[#05051A]">
                    Information
                  </th>
                  <th className="px-4 py-3 font-semibold text-[#05051A]">
                    Retention
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DATA_RETENTION_ROWS.map((row) => (
                  <tr key={row.information} className="bg-white">
                    <td className="px-4 py-3 align-top font-medium text-[#05051A]">
                      {row.information}
                    </td>
                    <td className="px-4 py-3 align-top text-slate-700">
                      {row.retention}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </LegalSection>

        <LegalSection id="account-deletion" title="9. Account Deletion">
          <p>
            You may request deletion of your Account at any time by writing to
            us from the email address registered on the Account, using the
            contact details in section 15 (Grievance Officer and Contact), or via{" "}
            <Link
              href="/delete-account"
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              /delete-account
            </Link>
            .
          </p>
          <p>
            <strong>
              We will delete your Account within thirty (30) days after
              receiving your request.
            </strong>
          </p>
          <p>
            Deletion removes your profile, sign-in details, team access, camera
            settings, alert settings and all Event clips, images and analysis
            results stored for your Account. Your devices are released from the
            Account.
          </p>
          <p>
            Active subscriptions end on deletion. Payments already made are
            addressed in our Terms and Conditions.
          </p>
          <p>
            We retain only those records that applicable law requires us to
            keep, as described in section 8 (Data Retention). These records
            contain only the information the law requires and are not used for
            any other purpose.
          </p>
          <p>
            Copies held in backups are overwritten in the normal backup cycle
            and are not used to restore deleted data to your Account.
          </p>
          <p>
            Where you are the sole owner of a workspace, deleting your Account
            deletes that workspace and all its data.
          </p>
        </LegalSection>

        <LegalSection id="data-security" title="10. Data Security">
          <p>
            Connections to the Services are protected by encryption in transit
            (HTTPS).
          </p>
          <p>
            Camera network addresses are stored in encrypted form. Device
            credentials are stored in a form that cannot be read back.
          </p>
          <p>
            Each Account can access only its own data. Access by our personnel
            is limited to what their work requires.
          </p>
          <p>
            Event clips and images are made available through short-lived secure
            links.
          </p>
          <p>
            No method of transmission or storage is completely secure. If we
            become aware of a breach affecting your Personal Information, we will
            notify you and the relevant authorities as required by law.
          </p>
        </LegalSection>

        <LegalSection id="your-rights" title="11. Your Rights">
          <p>You may request that we:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              confirm and provide a summary or copy of the Personal Information
              we hold about you;
            </li>
            <li>
              correct inaccurate or incomplete Personal Information;
            </li>
            <li>
              delete your Personal Information, as set out in section 9 (Account
              Deletion);
            </li>
            <li>
              withdraw any consent you have given, without affecting processing
              carried out before withdrawal; and
            </li>
            <li>
              allow you to nominate another person to exercise your rights in
              the event of your death or incapacity.
            </li>
          </ul>
          <p>
            To exercise these rights, contact us as set out in section 15
            (Grievance Officer and Contact). We will respond within thirty (30)
            days. You may also update your profile and alert settings within the
            applications.
          </p>
        </LegalSection>

        <LegalSection id="children" title="12. Children">
          <p>
            The Services are intended for businesses and adults. We do not
            knowingly collect Personal Information from anyone under the age of
            18. If you believe a minor has provided us with Personal
            Information, please contact us and we will delete it.
          </p>
        </LegalSection>

        <LegalSection
          id="cookies-and-similar-technologies"
          title="13. Cookies and Similar Technologies"
        >
          <p>
            Our website and applications use cookies and similar technologies to
            keep you signed in and to measure usage. You may disable cookies in
            your browser settings, but you may then be unable to sign in.
          </p>
        </LegalSection>

        <LegalSection
          id="changes-to-this-privacy-policy"
          title="14. Changes to this Privacy Policy"
        >
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any material change through the applications or by email
            before it takes effect. The Effective Date above indicates when this
            Privacy Policy was last updated.
          </p>
        </LegalSection>

        <LegalSection
          id="grievance-officer-and-contact"
          title="15. Grievance Officer and Contact"
        >
          <p>
            For any question, request or complaint relating to your Personal
            Information, please contact KavachX Private Limited at{" "}
            <a
              href={`mailto:${LEGAL_COMPANY_INFO.contactEmail}`}
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              {LEGAL_COMPANY_INFO.contactEmail}
            </a>{" "}
            or through the contact details published on our{" "}
            <Link
              href="/contact"
              className="text-cyan-700 underline underline-offset-4"
            >
              website
            </Link>{" "}
            or in the Kairos application. Please write from the email address
            registered on your Account so that we can verify your identity.
          </p>
          <p>
            Our Grievance Officer may be contacted through the same contact
            details (
            <a
              href={`mailto:${LEGAL_COMPANY_INFO.contactEmail}`}
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              {LEGAL_COMPANY_INFO.contactEmail}
            </a>
            ). We will acknowledge complaints promptly and endeavour to resolve
            them within thirty (30) days.
          </p>
          <p>
            If you are not satisfied with our response, you may lodge a
            complaint with the Data Protection Board of India, once it is in
            operation, or with any other authority having jurisdiction.
          </p>
        </LegalSection>

        <LegalSection
          id="google-sign-in-and-google-user-data"
          title="16. Google Sign-In and Google User Data"
        >
          <div className="space-y-4">
            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Authentication Through Google
              </h3>
              <p>
                KavachX provides users with the option to authenticate using
                their Google account.
              </p>
              <p className="mt-2">
                When a user chooses Google Sign-In, we access limited
                information from Google, specifically:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-2">
                <li>
                  <strong>Google Account Identifier:</strong> Used to uniquely
                  identify the user&apos;s Google account and authenticate them
                  within KavachX.
                </li>
                <li>
                  <strong>Email Address:</strong> Used for account
                  identification and authentication purposes.
                </li>
              </ul>
              <p className="mt-2">
                We do not access Google Contacts, Google Drive, Gmail messages,
                Calendar data, or any other Google services or personal
                information.
              </p>
            </div>

            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Purpose of Data Usage
              </h3>
              <p>
                The information obtained through Google Sign-In is used
                exclusively to:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-2">
                <li>Authenticate users securely.</li>
                <li>
                  Identify and associate a Google account with a KavachX
                  account.
                </li>
                <li>
                  Prevent unauthorized access and maintain account security.
                </li>
              </ul>
              <p className="mt-2">
                Users provide their name and other required profile information
                separately during registration on KavachX. We do not rely on
                Google&apos;s profile information for this purpose.
              </p>
            </div>

            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Data Storage and Retention
              </h3>
              <p>
                The Google account identifier and email address may be securely
                stored and associated with the user&apos;s KavachX account to
                facilitate authentication and account management.
              </p>
              <p className="mt-2">
                This information is retained while the user&apos;s account
                remains active or as required by applicable laws.
              </p>
              <p className="mt-2">
                Upon account deletion, associated Google authentication
                information is deleted, except where retention is legally
                required.
              </p>
            </div>

            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Data Sharing
              </h3>
              <p>
                We do not sell, rent, or share Google user data with third
                parties for advertising or marketing purposes.
              </p>
              <p className="mt-2">
                Google authentication information is used only to provide and
                maintain the authentication functionality of KavachX.
              </p>
            </div>

            <div>
              <h3 className="font-syne text-base sm:text-lg font-semibold text-[#05051A] mb-2">
                Google API Services User Data Policy
              </h3>
              <p>
                Our use and transfer of information received from Google APIs
                will adhere to the Google API Services User Data Policy,
                including the Limited Use requirements.
              </p>
            </div>
          </div>
        </LegalSection>
      </LegalDocumentLayout>
    </main>
  );
}
