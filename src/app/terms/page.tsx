import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Khalsa Property Dealers",
  description:
    "The terms that apply when you use the Khalsa Property Dealers website and services for buying, selling and builder collaboration in Delhi and Gurugram.",
  alternates: { canonical: "https://www.khalsapropertydealers.com/terms" },
  openGraph: {
    title: "Terms & Conditions | Khalsa Property Dealers",
    url: "https://www.khalsapropertydealers.com/terms",
    siteName: "Khalsa Property Dealers",
    locale: "en_IN",
    type: "website",
  },
};

const UPDATED = "15 December 2026";

const sections: LegalSection[] = [
  {
    id: "interpretation",
    heading: "Interpretation and Definitions",
    body: (
      <>
        <h3>Interpretation</h3>
        <p>
          Words with an initial capital letter have the meanings defined below.
          These definitions apply whether the words appear in the singular or
          the plural.
        </p>
        <h3>Definitions</h3>
        <ul>
          <li><strong>Company</strong> (&ldquo;KPD&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) means Khalsa Property Dealers, Plot # 2, Sanjay Nagar, Gulabi Bagh, Delhi 110007, India.</li>
          <li><strong>Website</strong> means khalsapropertydealers.com and its pages.</li>
          <li><strong>Service</strong> means the Website and the property services we offer through it, by phone, by email and on WhatsApp, including help with buying, selling and builder collaboration.</li>
          <li><strong>Listing</strong> means any property, project or price information shown on the Website or shared by us.</li>
          <li><strong>Terms</strong> means these Terms &amp; Conditions, which form the entire agreement between you and the Company about the use of the Website.</li>
          <li><strong>Third-party Service</strong> means any service or content provided by someone other than the Company, such as WhatsApp, Google Maps or social media.</li>
          <li><strong>You</strong> means the person using the Website or the Service, or the organisation on whose behalf that person is using it.</li>
        </ul>
      </>
    ),
  },
  {
    id: "acknowledgment",
    heading: "Acknowledgment",
    body: (
      <>
        <p>
          These Terms govern your use of the Website and the Service. By using
          the Website, you agree to be bound by them. If you do not agree,
          please do not use the Website.
        </p>
        <p>
          You confirm that you are at least 18 years old. You agree to give
          accurate information in our forms, to use the Website only for lawful
          purposes, and not to copy, misuse or interfere with the Website or its
          content.
        </p>
        <p>
          Your use of the Service is also subject to our{" "}
          <Link href="/privacy">Privacy Policy</Link>, which explains how we
          collect and use your personal information.
        </p>
      </>
    ),
  },
  {
    id: "property-information",
    heading: "Property Information",
    body: (
      <>
        <p>
          Listings, prices, areas, photos, renders and project details on the
          Website are for general information. They are based on details given
          to us by owners, builders and other sources and may change without
          notice. Some images are architectural renders or representative
          photos.
        </p>
        <p>
          Nothing on the Website is an offer or a contract. Before you pay any
          amount or sign any agreement, you should visit the property, check the
          title documents, approvals and charges yourself, and take independent
          legal and financial advice. Any deal is made directly between the
          buyer and seller, or the owner and builder, on the terms they agree in
          writing.
        </p>
      </>
    ),
  },
  {
    id: "links",
    heading: "Links to Other Websites",
    body: (
      <p>
        The Website may contain links to Third-party Services that are not owned
        or controlled by the Company. We have no control over, and accept no
        responsibility for, their content, privacy policies or practices. We
        recommend that you read the terms and privacy policies of any
        third-party site you visit.
      </p>
    ),
  },
  {
    id: "termination",
    heading: "Termination",
    body: (
      <p>
        We may suspend or end your access to the Website or the Service at any
        time, without notice, if you breach these Terms or misuse the Website.
        On termination, your right to use the Website ends immediately.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of Liability",
    body: (
      <p>
        To the maximum extent permitted by applicable law, the Company will not
        be liable for any indirect, incidental, special or consequential loss,
        including loss of profit, data or opportunity, arising from your use of
        the Website, your reliance on any Listing, or any transaction between
        you and a third party, even if we were told such loss was possible.
      </p>
    ),
  },
  {
    id: "disclaimer",
    heading: "“AS IS” and “AS AVAILABLE” Disclaimer",
    body: (
      <p>
        The Website is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo;, with all faults and without warranty of any kind. We
        do not promise that the Website will be uninterrupted, error-free or
        free of harmful components, or that any Listing is complete, accurate
        or still available.
      </p>
    ),
  },
  {
    id: "governing-law",
    heading: "Governing Law",
    body: (
      <p>
        These Terms and your use of the Website are governed by the laws of
        India. Subject to the section below, the courts at Delhi will have
        exclusive jurisdiction over any dispute arising from them.
      </p>
    ),
  },
  {
    id: "disputes",
    heading: "Disputes Resolution",
    body: (
      <p>
        If you have a concern or dispute about the Website or the Service, you
        agree to first try to resolve it informally by contacting us using the
        details below.
      </p>
    ),
  },
  {
    id: "severability",
    heading: "Severability and Waiver",
    body: (
      <>
        <h3>Severability</h3>
        <p>
          If any provision of these Terms is held to be unenforceable or
          invalid, it will be changed and interpreted to achieve its purpose as
          far as the law allows, and the remaining provisions will continue in
          full force.
        </p>
        <h3>Waiver</h3>
        <p>
          If we do not exercise a right under these Terms, that does not waive
          our ability to exercise it, or any other right, later.
        </p>
      </>
    ),
  },
  {
    id: "translation",
    heading: "Translation Interpretation",
    body: (
      <p>
        If these Terms are translated, the English version will prevail in case
        of any dispute.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to These Terms and Conditions",
    body: (
      <p>
        We may change these Terms at any time. Changes take effect when they are
        posted on this page, and the &ldquo;Last updated&rdquo; date above will
        change. By continuing to use the Website after changes are posted, you
        agree to the revised Terms.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact Us",
    body: (
      <>
        <p>If you have any questions about these Terms &amp; Conditions, contact us:</p>
        <div className="mt-5 rounded-[20px] bg-[#f4f6fa] p-6">
          <p className="!mt-0 font-semibold text-gray-900">Khalsa Property Dealers</p>
          <p className="!mt-1">Plot # 2, Sanjay Nagar, Gulabi Bagh, Delhi 110007, India</p>
          <p className="!mt-1">
            Email: <a href="mailto:info@khalsaproperty.in">info@khalsaproperty.in</a>
          </p>
          <p className="!mt-1">
            Phone / WhatsApp: <a href="tel:+919212717362">+91 92127 17362</a>
          </p>
        </div>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated={UPDATED}
      intro={
        <p>
          Please read these Terms &amp; Conditions carefully before using the
          Khalsa Property Dealers website or our services.
        </p>
      }
      sections={sections}
    />
  );
}
