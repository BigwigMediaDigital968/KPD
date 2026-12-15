import type { Metadata } from "next";
import HomePage from "../../components/HomePage";
import { faqs } from "../../components/faqData";

const title = "Trusted Property Dealer in Delhi | Khalsa Property Dealers";
const description =
  "Looking for a property dealer in Delhi? KPD, a real estate consultant in Delhi with 24+ years, helps you buy, sell and collaborate. Call today.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "property dealer in Delhi",
    "real estate consultant in Delhi",
    "buy property in Delhi",
    "sell property in Delhi",
    "builder floors in Delhi",
    "plots in Delhi",
    "commercial property dealer in Delhi",
    "builder collaboration in Delhi",
    "Khalsa Property Dealers",
  ],
  alternates: { canonical: "https://www.khalsapropertydealers.com/" },
  openGraph: {
    title,
    description,
    url: "https://www.khalsapropertydealers.com/",
    siteName: "Khalsa Property Dealers",
    locale: "en_IN",
    type: "website",
    images: [
      "https://res.cloudinary.com/dyum0r6gf/image/upload/v1770033007/WhatsApp_Image_2026-02-02_at_5.10.26_PM_mn1xam.jpg",
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomePage />
    </>
  );
}
