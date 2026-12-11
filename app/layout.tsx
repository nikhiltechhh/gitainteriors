import type { Metadata, Viewport } from "next";
import { Poppins, Cormorant_Garamond, Allura } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/data";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const title =
  "Gita Interiors | Interior Designers in Hyderabad | Commercial & Residential";
const description =
  "Gita Interiors is an interior design company in Hyderabad founded by Nikhil Kumar Akkenepally. Interior services for homes and businesses. Call +91 99636 51515.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Gita Interiors" },
  description,
  applicationName: site.name,
  keywords: [
    "interiors",
    "interiors Hyderabad",
    "interior design Hyderabad",
    "interior designers in Hyderabad",
    "interior designers Hyderabad",
    "best interior designers in Hyderabad",
    "turnkey interiors Hyderabad",
    "turnkey interior solutions",
    "commercial interior designers Hyderabad",
    "residential interior designers Hyderabad",
    "office interior designers Hyderabad",
    "home interiors Hyderabad",
    "modular kitchen Hyderabad",
    "wardrobe designers Hyderabad",
    "villa interiors Hyderabad",
    "apartment interiors Hyderabad",
    "Gita Interiors",
    "Gita Interiors Hyderabad",
    "Nikhil Kumar Akkenepally",
    "Nikhil Akkenepally",
    "Akkenepally",
  ],
  authors: [{ name: site.founder, url: `${site.url}${site.founderSlug}` }],
  creator: site.founder,
  publisher: site.name,
  category: "Interior Design",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: "/logo-dark.png",
        width: 1200,
        height: 630,
        alt: "Gita Interiors — Commercial & Residential Interiors, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logo-dark.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, email: true, address: false },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
  },
  // After verifying in Google Search Console, paste the code here:
  // verification: { google: "your-code" },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${poppins.variable} ${cormorant.variable} ${allura.variable}`}
    >
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
