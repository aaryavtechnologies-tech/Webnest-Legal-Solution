import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { MotionProvider } from "@/components/MotionPrimitives";
import { SITE_INFO } from "@/data/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#24252B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.domain),
  title: {
    default: "WebNest Legal Solutions | Business Registration, Tax & IP Consultancy",
    template: "%s | WebNest Legal Solutions",
  },
  description:
    "WebNest Legal Solutions is a private legal and business compliance consultancy in Kolkata offering company registration, FSSAI, GST, income tax filing, drafting, and trademark & IP assistance across India.",
  keywords: [
    "WebNest Legal Solutions",
    "Business Registration Kolkata",
    "Private Limited Company Registration",
    "LLP Registration India",
    "GST Registration Kolkata",
    "FSSAI Registration",
    "Trademark Registration India",
    "Legal Consultancy Kolkata",
    "Income Tax Return Filing",
    "MSME Udyam Registration",
  ],
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_INFO.domain,
    siteName: SITE_INFO.brandName,
    title: "WebNest Legal Solutions | Your Business. Your Vision. Our Professional Guidance.",
    description:
      "From business registration to taxation, compliance and brand protection, WebNest Legal Solutions helps simplify your business journey with professional assistance.",
    images: [
      {
        url: "/images/hero-executive-office.jpg",
        width: 1200,
        height: 675,
        alt: "WebNest Legal Solutions — Legal & Business Compliance Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebNest Legal Solutions | Business Registration & Legal Compliance",
    description:
      "Professional private consultancy for business registration, FSSAI, GST, ITR, drafting, and trademark & IP compliance in Kolkata and across India.",
    images: ["/images/hero-executive-office.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE_INFO.brandName,
    url: SITE_INFO.domain,
    logo: `${SITE_INFO.domain}/images/webnest-blue.png`,
    image: `${SITE_INFO.domain}/images/hero-legal-desk.jpg`,
    description:
      "Private legal, taxation, trademark, and business registration consultancy in Kolkata, West Bengal, serving entrepreneurs and businesses across India.",
    telephone: "+91-62916-87255",
    email: SITE_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Tobacco House, 3rd Floor, Room No. 308 (South 1), Old Court House, Lal Bazar Street, Radha Bazar Corner",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700001",
      addressCountry: "IN",
    },
    areaServed: "IN",
    sameAs: [
      SITE_INFO.social.facebook,
      SITE_INFO.social.instagram,
      SITE_INFO.social.youtube,
      SITE_INFO.social.linkedin,
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#34343A] antialiased selection:bg-[#722F43] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#24252B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloatingButton />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
