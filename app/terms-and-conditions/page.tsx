import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalDocumentLayout,
  LegalSection,
} from "@/components/legal/legal-document-layout";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import { LEGAL_COMPANY_INFO, type LegalTocItem } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Review the Terms and Conditions governing access to and use of Kairos and KavachX Private Limited Services.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Terms and Conditions | KavachX",
    description:
      "Review the Terms and Conditions governing access to and use of Kairos and KavachX Private Limited Services.",
    url: "https://kavachx.io/terms-and-conditions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | KavachX",
    description:
      "Review the Terms and Conditions governing access to and use of Kairos and KavachX Private Limited Services.",
  },
  alternates: {
    canonical: "https://kavachx.io/terms-and-conditions",
  },
};

const TERMS_TOC: LegalTocItem[] = [
  { id: "acceptance-of-terms", title: "1. Acceptance of Terms" },
  { id: "definitions", title: "2. Definitions" },
  { id: "eligibility-and-accounts", title: "3. Eligibility and Accounts" },
  { id: "the-services", title: "4. The Services" },
  {
    id: "customer-responsibilities-and-lawful-use",
    title: "5. Customer Responsibilities and Lawful Use",
  },
  { id: "the-edgebox", title: "6. The EdgeBox" },
  {
    id: "subscription-fees-and-payment",
    title: "7. Subscription, Fees and Payment",
  },
  {
    id: "alerts-are-an-aid-not-a-guarantee",
    title: "8. Alerts Are an Aid, Not a Guarantee",
  },
  { id: "data-and-privacy", title: "9. Data and Privacy" },
  { id: "account-deletion", title: "10. Account Deletion" },
  {
    id: "availability-and-changes-to-the-services",
    title: "11. Availability and Changes to the Services",
  },
  { id: "intellectual-property", title: "12. Intellectual Property" },
  { id: "third-party-services", title: "13. Third-Party Services" },
  { id: "disclaimer-of-warranties", title: "14. Disclaimer of Warranties" },
  { id: "limitation-of-liability", title: "15. Limitation of Liability" },
  {
    id: "suspension-and-termination",
    title: "16. Suspension and Termination",
  },
  { id: "indemnification", title: "17. Indemnification" },
  {
    id: "governing-law-and-jurisdiction",
    title: "18. Governing Law and Jurisdiction",
  },
  { id: "vendors", title: "19. Vendors" },
  { id: "changes-to-these-terms", title: "20. Changes to these Terms" },
  {
    id: "grievance-officer-and-contact",
    title: "21. Grievance Officer and Contact",
  },
];

export default function TermsAndConditionsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms and Conditions | KavachX",
    description:
      "Review the Terms and Conditions governing access to and use of Kairos and KavachX Private Limited Services.",
    url: "https://kavachx.io/terms-and-conditions",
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
        title="Terms and Conditions"
        description="Please read these Terms and Conditions carefully before accessing or using Kairos and KavachX Services."
        effectiveDate="9 December 2026"
        lastUpdatedDate="9 December 2026"
        toc={TERMS_TOC}
        showDraftNotice={false}
        crossLink={{
          label: "Read Privacy Policy",
          href: "/privacy-policy",
          description: "Understand how KavachX handles your data.",
        }}
      >
        <LegalSection id="acceptance-of-terms" title="1. Acceptance of Terms">
          <p>
            These Terms and Conditions (the <strong>&ldquo;Terms&rdquo;</strong>)
            form a binding agreement between you and KavachX Private Limited (
            <strong>&ldquo;KavachX&rdquo;</strong>,{" "}
            <strong>&ldquo;we&rdquo;</strong>, <strong>&ldquo;us&rdquo;</strong>
            , <strong>&ldquo;our&rdquo;</strong>) governing your access to and
            use of Kairos, including the EdgeBox device, the Kairos mobile and
            web applications, our website and the associated cloud services
            (together, the <strong>&ldquo;Services&rdquo;</strong>).
          </p>
          <p>
            By creating an account or using the Services, you agree to these
            Terms and to our{" "}
            <Link
              href="/privacy-policy"
              className="text-cyan-700 underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            . If you do not agree, you must not use the Services.
          </p>
          <p>
            If you accept these Terms on behalf of a business, you represent
            that you have authority to bind that business.
          </p>
        </LegalSection>

        <LegalSection id="definitions" title="2. Definitions">
          <p>In these Terms:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>&ldquo;Account&rdquo;</strong> means a registered account
              on the Services.
            </li>
            <li>
              <strong>&ldquo;Customer&rdquo;</strong> means a person or business
              that owns or operates cameras connected to an EdgeBox.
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
              <strong>&ldquo;Vendor&rdquo;</strong> means an independent
              installer or reseller that sells, installs or supports the
              Services for Customers.
            </li>
            <li>
              <strong>&ldquo;Workspace&rdquo;</strong> means a separate set of
              devices, Events and billing within an Account.
            </li>
          </ul>
        </LegalSection>

        <LegalSection
          id="eligibility-and-accounts"
          title="3. Eligibility and Accounts"
        >
          <p>
            You must be at least 18 years of age and capable of entering into a
            binding contract.
          </p>
          <p>
            You must provide accurate information and keep it up to date,
            including your billing details.
          </p>
          <p>
            You are responsible for maintaining the confidentiality of your
            sign-in credentials and for all activity under your Account,
            including activity by members of your team.
          </p>
          <p>
            A person may own more than one Workspace. The owner of a Workspace
            determines who may access it and with what permissions.
          </p>
          <p>
            You must notify us immediately if you suspect unauthorised use of
            your Account.
          </p>
          <p>
            A Vendor is an independent business. A Vendor is not our employee or
            agent and has no authority to make representations or commitments on
            our behalf.
          </p>
        </LegalSection>

        <LegalSection id="the-services" title="4. The Services">
          <p>
            The EdgeBox analyses video from the Customer&apos;s cameras on the
            device. When it detects an incident such as fire, smoke or an
            unwanted person, it uploads a short Event clip and still image. We
            check the Event and alert the Customer.
          </p>
          <p>
            We do not store the Live Stream. We store only Events. Further
            details are set out in the{" "}
            <Link
              href="/privacy-policy"
              className="text-cyan-700 underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection
          id="customer-responsibilities-and-lawful-use"
          title="5. Customer Responsibilities and Lawful Use"
        >
          <p>
            The Customer determines where cameras are placed and who they
            record. The Customer shall:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              use the Services only for lawful purposes, such as protecting its
              own property and people;
            </li>
            <li>
              have the legal right to monitor each area covered by a camera;
            </li>
            <li>
              inform individuals who may be recorded, including by displaying
              clear notices and informing staff, and obtain any consent required
              by law;
            </li>
            <li>
              not place a camera in any area where individuals have a reasonable
              expectation of privacy, including washrooms, changing rooms and
              bedrooms;
            </li>
            <li>
              not use the Services to spy on, track or harass any person, or to
              contravene any law;
            </li>
            <li>
              not attempt to disrupt, overload, reverse-engineer or circumvent
              the Services, or tamper with the EdgeBox or its software; and
            </li>
            <li>
              not share its Account or use the Services to cause harm to others.
            </li>
          </ul>
          <p>
            We may suspend or terminate access to the Services for breach of
            this section, in accordance with section 16 (Suspension and
            Termination).
          </p>
        </LegalSection>

        <LegalSection id="the-edgebox" title="6. The EdgeBox">
          <p>
            The EdgeBox is supplied by us or by a Vendor. Ownership of the
            EdgeBox and any warranty are governed by the purchase or rental
            terms agreed when it was obtained.
          </p>
          <p>
            The Services require electrical power, an internet connection and
            cameras connected to the Customer&apos;s network.
          </p>
          <p>
            Installation and set-up may be carried out by a Vendor. The Customer
            shall not open, relocate or modify the EdgeBox except as instructed.
          </p>
          <p>
            Returning, replacing or removing an EdgeBox may end its
            subscription, as described in section 7 (Subscription, Fees and
            Payment).
          </p>
        </LegalSection>

        <LegalSection
          id="subscription-fees-and-payment"
          title="7. Subscription, Fees and Payment"
        >
          <p>
            The Services are provided on a subscription basis. There is one
            subscription per EdgeBox. The fee is charged per camera, per month,
            for the full number of cameras selected.
          </p>
          <p>
            Fees are stated exclusive of Goods and Services Tax (
            <strong>&ldquo;GST&rdquo;</strong>). GST is added to the fees. The
            total shown before payment is the amount charged.
          </p>
          <p>
            Payments are processed by Razorpay using a card, UPI AutoPay or
            another method offered at checkout. Razorpay&apos;s own terms apply
            to the payment. We do not store your payment details.
          </p>
          <p>
            Subscriptions renew monthly until cancelled. By subscribing, you
            authorise recurring charges.
          </p>
          <p>
            Before subscribing, you must provide your billing name and state
            and, where applicable, your GST number. We issue GST tax invoices on
            the basis of the details provided, and you must keep them accurate.
          </p>
          <p>
            A change in the number of cameras takes effect from the next billing
            cycle.
          </p>
          <p>
            You may cancel at any time. A cancelled subscription ends at the end
            of the billing month already paid for, and the Services continue
            until then. Cancellation cannot be reversed; a new subscription must
            be purchased.
          </p>
          <p>
            If a payment fails, the Services continue while the payment is
            retried for approximately three (3) days. If the payment is still
            unsuccessful, the subscription is suspended.
          </p>
          <p>
            While a subscription is not live, cameras cannot be added and the
            EdgeBox cannot upload new Events, so no new alerts will be
            delivered. Events already stored remain accessible until deleted in
            accordance with the Privacy Policy.
          </p>
          <p>
            A change in price applies to new subscriptions. An existing
            subscription retains its price.
          </p>
          <p>
            Payments made are not refunded automatically. If you believe you
            have been charged in error, please contact us and we will review the
            matter.
          </p>
        </LegalSection>

        <LegalSection
          id="alerts-are-an-aid-not-a-guarantee"
          title="8. Alerts Are an Aid, Not a Guarantee"
        >
          <p>
            <strong>
              Kairos is an additional layer of protection. It is not a certified
              fire alarm, burglar alarm, emergency service or safety system.
            </strong>
          </p>
          <p>
            Detection is performed by software and artificial intelligence. It
            may fail to detect genuine incidents and may generate false alarms.
            Results depend on camera position, lighting, weather, internet
            connectivity and other factors.
          </p>
          <p>
            Alerts may be delayed or may fail, including where the internet,
            electrical power, mobile network or a notification service is
            unavailable.
          </p>
          <p>
            You must not rely on the Services as your sole means of protection.
            You must maintain appropriate fire alarms, extinguishers, locks and
            emergency arrangements as required by law and good practice.
          </p>
          <p>In an emergency, contact the emergency services first.</p>
          <p>We do not warrant any level of detection accuracy or availability.</p>
        </LegalSection>

        <LegalSection id="data-and-privacy" title="9. Data and Privacy">
          <p>
            You retain ownership of the Events and the information you provide
            to us.
          </p>
          <p>
            You grant us permission to store, process and display your Events
            and information solely as necessary to provide the Services to you
            and as described in the Privacy Policy, including by submitting an
            Event to our AI analysis service for verification.
          </p>
          <p>
            You are responsible for the lawfulness of what your cameras record
            and for any request or complaint from individuals who are recorded.
          </p>
          <p>
            We handle Personal Information in accordance with the{" "}
            <Link
              href="/privacy-policy"
              className="text-cyan-700 underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            . We do not sell Personal Information and we do not use the Live
            Stream.
          </p>
        </LegalSection>

        <LegalSection id="account-deletion" title="10. Account Deletion">
          <p>
            You may request deletion of your Account at any time by contacting
            us in accordance with section 21 (Grievance Officer and Contact), or
            via{" "}
            <Link
              href="/delete-account"
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              /delete-account
            </Link>
            .
          </p>
          <p>
            We will delete your Account and the data associated with it within
            thirty (30) days after receiving your request, as described in the
            Privacy Policy. Records that applicable law requires us to retain,
            such as tax invoices and payment records, are retained for the
            period the law requires.
          </p>
          <p>
            Deletion of your Account ends your subscriptions. Payments already
            made are not refunded unless we agree or the law requires.
          </p>
          <p>
            Where you are the sole owner of a Workspace, that Workspace is
            deleted together with all its data.
          </p>
        </LegalSection>

        <LegalSection
          id="availability-and-changes-to-the-services"
          title="11. Availability and Changes to the Services"
        >
          <p>
            We endeavour to keep the Services available but do not guarantee
            uninterrupted or error-free operation. We may suspend the Services
            for maintenance or for reasons beyond our reasonable control.
          </p>
          <p>
            We may add, modify or remove features. If a change would materially
            reduce the Services you have paid for, we will give you prior
            notice.
          </p>
          <p>
            The Services depend on third parties, including cloud hosting,
            payment, messaging and AI providers. A failure of those providers
            may affect the Services.
          </p>
        </LegalSection>

        <LegalSection
          id="intellectual-property"
          title="12. Intellectual Property"
        >
          <p>
            Kairos and KavachX, and their software, designs and names, are owned
            by us or our licensors.
          </p>
          <p>
            We grant you a limited, personal, non-exclusive, non-transferable
            right to use the Services for the duration of these Terms and in
            accordance with them. You may not copy, sell or sublicense the
            Services.
          </p>
          <p>
            We may use any suggestions or feedback you provide without
            restriction or obligation to you.
          </p>
        </LegalSection>

        <LegalSection id="third-party-services" title="13. Third-Party Services">
          <p>
            Payment, SMS, WhatsApp, email, cloud and AI services are provided by
            third parties and are subject to their own terms. We are not
            responsible for those services, other than for selecting them with
            reasonable care.
          </p>
        </LegalSection>

        <LegalSection
          id="disclaimer-of-warranties"
          title="14. Disclaimer of Warranties"
        >
          <p>
            To the maximum extent permitted by law, the Services are provided
            &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We do not
            warrant that the Services will detect every incident, prevent any
            loss, or operate without interruption.
          </p>
        </LegalSection>

        <LegalSection
          id="limitation-of-liability"
          title="15. Limitation of Liability"
        >
          <p>
            To the maximum extent permitted by law, we shall not be liable for
            any loss arising from an Event that is missed, delayed or
            incorrectly identified; from failures of the internet, electrical
            power or third-party services; from the manner in which you place or
            use cameras; or for any indirect or consequential loss, including
            loss of profit, business or data.
          </p>
          <p>
            Our total liability to you in connection with the Services is
            limited to the fees you paid for the Services in the twelve (12)
            months preceding the claim.
          </p>
          <p>
            Nothing in these Terms excludes or limits any liability that cannot
            be excluded or limited under applicable law.
          </p>
        </LegalSection>

        <LegalSection
          id="suspension-and-termination"
          title="16. Suspension and Termination"
        >
          <p>
            You may stop using the Services and cancel your subscription at any
            time in accordance with section 7 (Subscription, Fees and Payment).
          </p>
          <p>
            We may suspend or terminate your Account immediately if you breach
            these Terms, use the Services unlawfully, endanger others, or fail
            to pay. Where practicable, we will give you prior warning.
          </p>
          <p>
            On termination, section 10 (Account Deletion) applies. Provisions
            that by their nature are intended to survive termination, including
            sections 12, 15, 17 and 18, will continue to apply.
          </p>
        </LegalSection>

        <LegalSection id="indemnification" title="17. Indemnification">
          <p>
            You shall indemnify us against any costs and losses we incur as a
            result of a claim by a third party arising from your breach of these
            Terms or of applicable law, including unlawful monitoring of
            individuals.
          </p>
        </LegalSection>

        <LegalSection
          id="governing-law-and-jurisdiction"
          title="18. Governing Law and Jurisdiction"
        >
          <p>These Terms are governed by the laws of India.</p>
          <p>
            Any dispute arising out of or in connection with these Terms that
            cannot be resolved by discussion shall be subject to the
            jurisdiction of the courts at the place of the registered office of
            KavachX Private Limited in India.
          </p>
        </LegalSection>

        <LegalSection id="vendors" title="19. Vendors">
          <p>
            Vendors who earn commission from KavachX are also bound by
            KavachX&apos;s separate Vendor Commission Terms. Those terms do not
            give Vendors any right to Events or to Personal Information beyond
            what is described in the Privacy Policy.
          </p>
        </LegalSection>

        <LegalSection
          id="changes-to-these-terms"
          title="20. Changes to these Terms"
        >
          <p>
            We may update these Terms from time to time. We will notify you of
            any material change through the applications or by email before it
            takes effect. Continued use of the Services after the change takes
            effect constitutes acceptance of the updated Terms. If you do not
            accept the updated Terms, you may cancel your subscription and
            request deletion of your Account.
          </p>
        </LegalSection>

        <LegalSection
          id="grievance-officer-and-contact"
          title="21. Grievance Officer and Contact"
        >
          <p>
            For support, questions, Account deletion requests and complaints,
            please contact KavachX Private Limited at{" "}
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
            or in the Kairos application. Our Grievance Officer may be contacted
            through the same contact details (
            <a
              href={`mailto:${LEGAL_COMPANY_INFO.contactEmail}`}
              className="text-cyan-700 font-medium underline underline-offset-4"
            >
              {LEGAL_COMPANY_INFO.contactEmail}
            </a>
            ).
          </p>
        </LegalSection>
      </LegalDocumentLayout>
    </main>
  );
}
