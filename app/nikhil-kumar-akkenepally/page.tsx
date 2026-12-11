import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import { images, site, socials } from "@/lib/data";

const pageUrl = `${site.url}${site.founderSlug}`;

export const metadata: Metadata = {
  title: "Nikhil Kumar Akkenepally | Founder of Gita Interiors, Hyderabad",
  description:
    "Nikhil Kumar Akkenepally is the founder of Gita Interiors, an interior design company in Hyderabad for commercial and residential turnkey interiors.",
  alternates: { canonical: site.founderSlug },
  openGraph: {
    type: "profile",
    title: "Nikhil Kumar Akkenepally, Founder of Gita Interiors",
    description: "Founder of Gita Interiors, commercial and residential interior designers in Hyderabad.",
    url: pageUrl,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Gita Interiors" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: "Nikhil Kumar Akkenepally, Founder of Gita Interiors",
      mainEntity: { "@id": `${site.url}/#founder` },
      isPartOf: { "@id": `${site.url}/#website` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#founder`,
      name: site.founder,
      givenName: "Nikhil Kumar",
      familyName: "Akkenepally",
      jobTitle: "Founder",
      url: pageUrl,
      worksFor: { "@id": `${site.url}/#business` },
      description: `${site.founder} is the founder of Gita Interiors, an interior design company in Hyderabad.`,
      knowsAbout: ["Interior design", "Turnkey interiors", "Commercial interiors", "Residential interiors", "Modular kitchens"],
      homeLocation: { "@type": "Place", name: "Hyderabad, Telangana, India" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: site.founder, item: pageUrl },
      ],
    },
  ],
};

export default function FounderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="subpage">
        <section className="container subpage__head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span aria-current="page">Founder</span>
          </nav>
          <p className="eyebrow">Founder, Gita Interiors</p>
          <h1 className="display display--md">Nikhil Kumar Akkenepally</h1>
        </section>

        <section className="container founder-page">
          <div className="founder-page__text">
            <p className="about__lead">
              Nikhil Kumar Akkenepally is the founder of Gita Interiors, a {site.city} company that
              designs and builds commercial and residential interiors.
            </p>
            <p className="body">
              He set up Gita Interiors so that clients could get their homes and offices done by one
              team, with clear pricing and a fixed handover date. Under his lead, the company handles
              the full journey of a project: site visit, layout, 3D design, drawings, quotation,
              material selection, site execution and handover.
            </p>
            <p className="body">
              Gita Interiors works on apartments, villas and independent houses, as well as offices,
              clinics, showrooms and retail stores across Hyderabad. Nikhil stays involved in every
              project and is the person clients can reach directly.
            </p>
            <div className="founder-page__contact">
              <a href={`tel:${site.phoneRaw}`} className="btn btn--dark">
                Call {site.phone}
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
            <p className="founder-page__follow">Follow Gita Interiors</p>
            <SocialLinks />
            <p className="sr-only">{socials.map((s) => s.label).join(", ")}</p>
          </div>
          <div className="founder-page__img">
            <Image src={images.turnkey} alt="Living room interior by Gita Interiors, founded by Nikhil Kumar Akkenepally" fill sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
