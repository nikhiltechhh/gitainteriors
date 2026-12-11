import { faqs, images, services, site, socials, testimonials } from "@/lib/data";

/**
 * JSON-LD structured data so Google understands the business, the founder,
 * the services and the FAQs (eligible for rich results).
 */
export default function StructuredData() {
  const businessId = `${site.url}/#business`;
  const founderId = `${site.url}/#founder`;
  const realReviews = testimonials.filter((t) => !t.sample);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        "@id": `${site.url}/#logo`,
        url: `${site.url}/logo-dark.png`,
        contentUrl: `${site.url}/logo-dark.png`,
        width: 1116,
        height: 557,
        caption: "Gita Interiors logo",
      },
      image: { "@id": `${site.url}/#logo` },
      founder: { "@id": founderId },
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": businessId },
    },
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": businessId,
      name: site.name,
      alternateName: "Gita Interior Design",
      description: site.description,
      slogan: site.specialty,
      url: site.url,
      logo: { "@id": `${site.url}/#logo` },
      image: [`${site.url}/logo-dark.png`, `${site.url}/og-image.jpg`, images.hero],
      parentOrganization: { "@id": `${site.url}/#organization` },
      priceRange: "₹₹",
      telephone: site.phoneRaw,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "State", name: "Telangana" },
      ],
      founder: { "@id": founderId },
      sameAs: socials.map((s) => s.href),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phoneRaw,
        email: site.email,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Telugu", "Hindi"],
      },
      knowsAbout: [
        "Interior design",
        "Turnkey interiors",
        "Commercial interiors",
        "Residential interiors",
        "Modular kitchens",
        "Wardrobes",
        "Office interiors",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Interior design services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.text, areaServed: "Hyderabad" },
        })),
      },
      ...(realReviews.length
        ? {
            review: realReviews.map((r) => ({
              "@type": "Review",
              reviewBody: r.quote,
              author: { "@type": "Person", name: r.name },
              reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5 },
            })),
          }
        : {}),
    },
    {
      "@type": "Person",
      "@id": founderId,
      name: site.founder,
      givenName: "Nikhil Kumar",
      familyName: "Akkenepally",
      jobTitle: "Founder",
      description: `${site.founder} is the founder of Gita Interiors, an interior design studio in Hyderabad specialising in commercial and residential turnkey interiors.`,
      worksFor: { "@id": businessId },
      url: `${site.url}${site.founderSlug}`,
      knowsAbout: ["Interior design", "Turnkey interiors", "Commercial interiors", "Residential interiors"],
      address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
