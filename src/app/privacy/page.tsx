import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "../../../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Khalsa Property Dealers",
  description:
    "How Khalsa Property Dealers collects, uses, shares and protects the personal information you share through our website, forms, calls and WhatsApp.",
  alternates: { canonical: "https://www.khalsapropertydealers.com/privacy" },
  openGraph: {
    title: "Privacy Policy | Khalsa Property Dealers",
    url: "https://www.khalsapropertydealers.com/privacy",
    siteName: "Khalsa Property Dealers",
    locale: "en_IN",
    type: "website",
  },
};

const UPDATED = "15 December 2026";

const contact = (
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
);

const sections: LegalSection[] = [
  {
    id: "definitions",
    heading: "Definitions",
    body: (
      <ul>
        <li><strong>Company</strong> (&ldquo;KPD&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) means Khalsa Property Dealers, Plot # 2, Sanjay Nagar, Gulabi Bagh, Delhi 110007, India.</li>
        <li><strong>Website</strong> means khalsapropertydealers.com and its pages.</li>
        <li><strong>Service</strong> means the Website and the property services we offer through it, by phone, by email and on WhatsApp.</li>
        <li><strong>Personal Data</strong> means any information that identifies you or can be linked to you, such as your name, phone number or email address.</li>
        <li><strong>Usage Data</strong> means information collected automatically when you use the Website, such as your IP address, browser type, the pages you visit and the time spent on them.</li>
        <li><strong>Cookies</strong> are small files placed on your device by the Website or by the tools it uses.</li>
        <li><strong>Service Providers</strong> are third parties that help us run the Website or the Service, such as hosting, email and analytics providers.</li>
        <li><strong>You</strong> means the person using the Website or the Service.</li>
      </ul>
    ),
  },
  {
    id: "collecting",
    heading: "Collecting and Using Your Personal Data",
    body: (
      <>
        <p>We collect the information you choose to give us, and some information automatically:</p>
        <ul>
          <li><strong>Enquiry and contact forms:</strong> your name, email address, mobile number, whether you want to buy or sell, and the requirements you describe. We send a one-time code to your email to confirm the enquiry.</li>
          <li><strong>Sell / list your property form:</strong> your name, email and phone number, and details of the property such as title, description, location, expected price, bedrooms, bathrooms, area, map and video links, and the photos you upload.</li>
          <li><strong>Newsletter:</strong> your email address, if you subscribe.</li>
          <li><strong>Calls, WhatsApp and email:</strong> the details you share with our team when you contact us directly.</li>
          <li><strong>Usage Data:</strong> collected automatically when you browse the Website, including your IP address, device and browser type, pages visited and referring site.</li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies and Tracking Technologies",
    body: (
      <>
        <p>
          The Website uses cookies and similar technologies to work properly and
          to understand how visitors use it. We use Google Analytics and
          Microsoft Clarity to measure traffic and improve our pages. Our
          Contact page shows an embedded Google Map, which may set its own
          cookies.
        </p>
        <p>
          You can block or delete cookies in your browser settings. Some parts
          of the Website may not work as intended if you do.
        </p>
      </>
    ),
  },
  {
    id: "use",
    heading: "Use of Your Personal Data",
    body: (
      <>
        <p>We use your Personal Data to:</p>
        <ul>
          <li>respond to your enquiry and call or message you back;</li>
          <li>shortlist properties that match your budget, location and purpose;</li>
          <li>review, list and market a property you ask us to sell;</li>
          <li>connect buyers, sellers, owners and builders for a transaction or collaboration you have asked us to help with;</li>
          <li>send you property updates or our newsletter, where you have asked for them;</li>
          <li>maintain, secure and improve the Website; and</li>
          <li>meet our legal and regulatory obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "Sharing Your Personal Data",
    body: (
      <>
        <p>We do not sell your Personal Data. We share it only when needed:</p>
        <ul>
          <li><strong>With the other party to a deal,</strong> such as a buyer, seller, owner or builder, when you ask us to take a transaction or collaboration forward;</li>
          <li><strong>With Service Providers</strong> that host the Website, send emails and verification codes, or provide analytics, under appropriate confidentiality;</li>
          <li><strong>With professionals</strong> such as lawyers or document writers involved in your transaction, with your consent;</li>
          <li><strong>For legal reasons,</strong> when required by law, a court or a government authority, or to protect our rights; and</li>
          <li><strong>In a business transfer,</strong> such as a merger or sale of our business, where your data may pass to the new owner under this policy.</li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    heading: "Retention of Your Data",
    body: (
      <p>
        We keep your Personal Data only for as long as we need it for the
        purposes in this policy, for example while your enquiry or listing is
        active and for a reasonable period afterwards, and as long as required
        to meet legal, tax and accounting obligations, resolve disputes and
        enforce our agreements. Usage Data is generally kept for a shorter
        period unless needed for security or to improve the Website.
      </p>
    ),
  },
  {
    id: "rights",
    heading: "Your Rights",
    body: (
      <>
        <p>
          Subject to applicable Indian law, including the Digital Personal Data
          Protection Act, 2023, you may ask us to:
        </p>
        <ul>
          <li>tell you what Personal Data we hold about you;</li>
          <li>correct or update it;</li>
          <li>delete it, where we no longer need it;</li>
          <li>stop sending you marketing messages or the newsletter; and</li>
          <li>withdraw any consent you have given.</li>
        </ul>
        <p>
          To make a request, contact us using the details below. We may need to
          confirm your identity first.
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "Security",
    body: (
      <p>
        We take reasonable technical and organisational measures to protect your
        Personal Data from loss, misuse and unauthorised access. No method of
        transmission over the internet or of electronic storage is completely
        secure, so we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: "children",
    heading: "Children’s Privacy",
    body: (
      <p>
        The Website and the Service are meant for adults. We do not knowingly
        collect Personal Data from anyone under 18. If you believe a child has
        shared Personal Data with us, please contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "external-links",
    heading: "External Links",
    body: (
      <p>
        The Website links to other sites and services, such as WhatsApp,
        Facebook, Instagram and Google Maps. We are not responsible for their
        content or privacy practices. Please read their privacy policies before
        sharing information with them.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. Changes take effect
        when the updated policy is posted on this page, and the &ldquo;Last
        updated&rdquo; date above will change. Please check this page
        periodically. Our <Link href="/terms">Terms &amp; Conditions</Link> also
        apply to your use of the Website.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact Us",
    body: (
      <>
        <p>If you have any questions about this Privacy Policy or your Personal Data, contact us:</p>
        {contact}
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={UPDATED}
      intro={
        <>
          <p>
            This Privacy Policy explains how Khalsa Property Dealers collects,
            uses, shares and protects your personal information when you use our
            website or contact us about buying, selling or collaborating on a
            property.
          </p>
          <p>
            By using the Website or sharing your details with us, you agree to
            the collection and use of information as described in this policy.
          </p>
        </>
      }
      sections={sections}
    />
  );
}
