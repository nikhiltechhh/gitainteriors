import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Interior Design Gallery | Homes, Kitchens & Offices in Hyderabad",
  description:
    "Photos of living rooms, bedrooms, modular kitchens, dining areas and offices by Gita Interiors, commercial and residential interior designers in Hyderabad.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Gita Interiors, Hyderabad",
    description:
      "Living rooms, bedrooms, kitchens, dining and office interiors.",
    url: `${site.url}/gallery`,
    images: [
      {
        url: "/logo-dark.png",
        width: 1200,
        height: 630,
        alt: "Gita Interiors gallery",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ImageGallery",
      "@id": `${site.url}/gallery#gallery`,
      name: "Gita Interiors gallery",
      description:
        "Interior design photos: living rooms, bedrooms, kitchens, dining areas and offices.",
      url: `${site.url}/gallery`,
      publisher: { "@id": `${site.url}/#business` },
      image: gallery.map((g) => ({
        "@type": "ImageObject",
        contentUrl: g.src,
        name: g.title,
        caption: g.alt,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Gallery",
          item: `${site.url}/gallery`,
        },
      ],
    },
  ],
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="subpage">
        <section className="container subpage__head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <span aria-current="page">Gallery</span>
          </nav>
          <h1 className="display display--md">Interior design gallery</h1>
          <p className="body subpage__lead">
            A selection of living rooms, bedrooms, kitchens, dining areas and
            offices. Tap any photo to see it larger.
          </p>
        </section>
        <section className="container subpage__body" aria-label="Photos">
          <Suspense fallback={null}>
            <GalleryGrid />
          </Suspense>
          <div className="subpage__cta">
            <p>Like what you see? Let&apos;s talk about your space.</p>
            <Link href="/#contact" className="btn btn--dark">
              Book a consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
