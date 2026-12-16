import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { getStudioSettingsCached } from "@/lib/settingsRepo";
import { getPublishedTestimonialsCached } from "@/lib/testimonialsRepo";
import "./globals.css";

const googleSans = Google_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-google-sans",
  display: "swap",
  adjustFontFallback: false,
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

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
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "Intrio Interior Design Blog & Portfolio RSS" },
      ],
    },
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, testimonials] = await Promise.all([
    getStudioSettingsCached(),
    getPublishedTestimonialsCached(),
  ]);

  const sameAs = [
    settings.social.facebook,
    settings.social.instagram,
    settings.social.twitter,
    settings.social.youtube,
  ]
    .map((u) => (u || "").trim())
    .filter((u) => /^https?:\/\//i.test(u));

  const reviewCount = testimonials.length;
  const avgRating =
    reviewCount > 0
      ? Number(
          (
            testimonials.reduce(
              (acc, t) => acc + Math.min(5, Math.max(1, t.rating ?? 5)),
              0
            ) / reviewCount
          ).toFixed(1)
        )
      : 5;

  return (
    <html lang="en" className={googleSans.variable}>
      <body className="min-h-screen antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "InteriorDesigner",
            name: `${settings.brandName} Interior Design`,
            url: siteUrl,
            logo: `${siteUrl}/images/logo.webp`,
            image: `${siteUrl}/images/slider/1.webp`,
            description:
              "Full-service residential and commercial interior design studio specializing in space planning, concept development, 3D rendering, and bespoke furnishings.",
            telephone: settings.phoneDisplay,
            email: settings.email,
            priceRange: "$$ - $$$",
            openingHours: settings.hours,
            areaServed: [
              "Thane",
              "Thane West",
              "Ghodbunder Road",
              "Bhiwandi",
              "Mumbai",
              "Kalyan",
            ],
            ...(sameAs.length > 0 ? { sameAs } : {}),
            address: {
              "@type": "PostalAddress",
              streetAddress: settings.address,
            },
            ...(reviewCount > 0
              ? {
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: String(avgRating),
                    bestRating: "5",
                    worstRating: "1",
                    reviewCount: String(reviewCount),
                  },
                  review: testimonials.slice(0, 5).map((item) => ({
                    "@type": "Review",
                    author: {
                      "@type": "Person",
                      name: item.author,
                    },
                    reviewBody: item.quote,
                    reviewRating: {
                      "@type": "Rating",
                      ratingValue: String(
                        Math.min(5, Math.max(1, item.rating ?? 5))
                      ),
                      bestRating: "5",
                      worstRating: "1",
                    },
                  })),
                }
              : {}),
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: `${settings.brandName} Interior Design`,
            url: siteUrl,
          }}
        />
        <SiteShell settings={settings}>{children}</SiteShell>
      </body>
    </html>
  );
}
