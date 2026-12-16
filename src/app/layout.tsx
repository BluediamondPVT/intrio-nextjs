import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GOOGLE_MAPS_PROFILE_URL,
  GOOGLE_PROFILE_RATING,
  GOOGLE_PROFILE_REVIEW_COUNT,
} from "@/data/settings";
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
    default:
      "Eagle Interior Wala — Luxury Interiors, 3D Flooring & Stretch Ceilings in Thane & Bhiwandi",
    template: "%s | Eagle Interior Wala",
  },
  description:
    "Eagle Interior Wala (Eagle 3D Flooring · 4.9★ Rated) crafts bespoke modular interiors, wooden & SPC flooring, epoxy 3D floors, 3D wallpapers, and stretch ceilings across Thane, Bhiwandi & Mumbai.",
  keywords: [
    "Eagle Interior Wala",
    "Eagle 3D Flooring",
    "interior designer in Thane",
    "interior designer in Bhiwandi",
    "wooden flooring Thane",
    "epoxy 3D flooring Bhiwandi",
    "stretch ceiling Mumbai",
    "3D wallpaper Thane West",
    "turnkey home interiors",
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        {
          url: "/feed.xml",
          title: "Eagle Interior Wala Blog & Portfolio RSS",
        },
      ],
    },
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  openGraph: {
    type: "website",
    siteName: "Eagle Interior Wala",
    title:
      "Eagle Interior Wala — Luxury Interiors, 3D Flooring & Stretch Ceilings",
    description:
      "Turnkey interior architecture, wooden & SPC flooring, 3D wallpapers, and stretch ceilings serving Thane, Bhiwandi, and Mumbai.",
    images: ["/images/slider/1.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eagle Interior Wala — Interior Design & 3D Flooring",
    description:
      "Turnkey interior design, modular kitchens, wooden flooring, and stretch ceilings in Thane & Bhiwandi.",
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
    GOOGLE_MAPS_PROFILE_URL,
  ]
    .map((u) => (u || "").trim())
    .filter((u) => /^https?:\/\//i.test(u));

  const reviewCount = Math.max(GOOGLE_PROFILE_REVIEW_COUNT, testimonials.length);
  const avgRating = GOOGLE_PROFILE_RATING;

  return (
    <html lang="en" className={googleSans.variable}>
      <body className="min-h-screen antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "InteriorDesigner",
            name: settings.brandName,
            alternateName: "Eagle 3D Flooring",
            url: siteUrl,
            logo: `${siteUrl}/images/logo.webp`,
            image: `${siteUrl}/images/slider/1.webp`,
            description:
              "Turnkey residential & commercial interior studio specializing in wooden & SPC flooring, epoxy 3D flooring, stretch ceilings, 3D wallpapers, and modular interiors across Thane & Bhiwandi.",
            telephone: settings.phoneDisplay,
            email: settings.email,
            priceRange: "$$ - $$$",
            openingHours: settings.hours,
            areaServed: [
              "Thane",
              "Thane West",
              "Ghodbunder Road",
              "Bhiwandi",
              "Kalyan",
              "Mumbai",
            ],
            ...(sameAs.length > 0 ? { sameAs } : {}),
            address: {
              "@type": "PostalAddress",
              streetAddress: settings.address,
              addressLocality: "Narpoli, Bhiwandi",
              addressRegion: "Maharashtra",
              postalCode: "421305",
              addressCountry: "IN",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: String(avgRating),
              bestRating: "5",
              worstRating: "1",
              reviewCount: String(reviewCount),
            },
            ...(testimonials.length > 0
              ? {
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
