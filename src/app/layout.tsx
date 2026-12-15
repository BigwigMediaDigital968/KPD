import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import ScrollToTopButton from "../../components/ScrollToTopButton";

// Site typefaces: Noto Serif for headings, Manrope for text
const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Google Site Verification */}
        <meta
          name="google-site-verification"
          content="01qxqZ3EUKX959czFvlJ3xKEGPFDCcGL1y1ZFj8dWKM"
        />

        {/* ✅ Google Tag Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-N9CHCS7D6P"
        ></script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "v8i9n8gpsq");
  `}
        </Script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-N9CHCS7D6P');
            `,
          }}
        />
      </head>

      <body
        className={`${notoSerif.variable} ${manrope.variable} ${manrope.className} [&_:is(h1,h2,h3)]:font-[family-name:var(--font-noto-serif)] [&_:is(h1,h2,h3)]:font-medium antialiased`}
      >
        {children}

        {/* ✅ RealEstateAgent Schema */}
        <Script
          id="realestate-schema"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateAgent",
            "@id": "https://www.khalsapropertydealers.com/#localbusiness",
            name: "Khalsa Property Dealers",
            image:
              "https://www.khalsapropertydealers.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.87c58a64.png&w=256&q=75&dpl=dpl_5eZJcmVLYCpq9A5GQYo989anqtNM",
            url: "https://www.khalsapropertydealers.com/",
            telephone: "+91 9212717362",
            priceRange: "₹₹₹",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Plot 2, Sanjay Nagar, Gulabi Bagh",
              addressLocality: "Delhi",
              addressRegion: "Delhi",
              postalCode: "110007",
              addressCountry: "IN",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "10:00",
                closes: "19:45",
              },
            ],
            sameAs: [
              "https://www.facebook.com/khalsaproperties",
              "https://www.instagram.com/kpd_developers?igsh=MXV5bzI4bjZwczR2bA==",
            ],
            description:
              "With our area ability and accomplished professionals, we are able to accommodate our clients Construction and Architectural Services. We provide residential apartments, Kothis, Villas, and Real Estate Consultancy Services like Industrial Property, Warehouse Services, Commercial Property Services, and Property Renting Services in Delhi/NCR.",
          })}
        </Script>

        {/* FAQ schema lives on the home page (src/app/page.tsx), built from its visible FAQ. */}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
