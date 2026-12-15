import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const googleSans = Google_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-google-sans",
  display: "swap",
  adjustFontFallback: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Intrio — Luxury Residential & Commercial Interior Design",
    template: "%s | Intrio — Interior Design",
  },
  description:
    "Intrio designs refined residential and commercial interiors blending comfort, spatial flow, bespoke furniture curation, and timeless architectural elegance.",
  keywords: [
    "interior design studio",
    "luxury residential interior design",
    "commercial interior design",
    "space planning",
    "3D interior rendering",
    "furniture curation",
    "Intrio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Intrio — Interior Design",
    title: "Intrio — Luxury Residential & Commercial Interior Design",
    description:
      "We design refined interiors that blend comfort and style, creating spaces that feel inviting and functional.",
    images: ["/images/slider/1.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Intrio — Interior Design",
    description:
      "Refined residential and commercial interior design, space planning, and 3D visualization.",
    images: ["/images/slider/1.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/icon.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={googleSans.variable}>
      <body className="min-h-screen antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "InteriorDesigner",
            name: "Intrio Interior Design",
            url: siteUrl,
            logo: `${siteUrl}/images/logo.webp`,
            image: `${siteUrl}/images/slider/1.webp`,
            description:
              "Full-service residential and commercial interior design studio specializing in space planning, concept development, 3D rendering, and bespoke furnishings.",
            telephone: "(212) 555-0134",
            email: "contact@intrio.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "350 5th Ave",
              addressLocality: "New York",
              addressRegion: "NY",
              postalCode: "10118",
              addressCountry: "US",
            },
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ],
              opens: "08:00",
              closes: "18:00",
            },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Intrio Interior Design",
            url: siteUrl,
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

