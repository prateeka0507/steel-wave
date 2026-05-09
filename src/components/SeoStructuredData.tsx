import { absoluteUrl, ADDRESS, EMAIL, getSiteOrigin, LOGO_PATH, PHONE, PHONE_DISPLAY, SITE_NAME, SITE_TAGLINE } from "@/config/seo";

export function SeoStructuredData() {
  const origin = getSiteOrigin();
  const logoUrl = absoluteUrl(LOGO_PATH);
  const homeUrl = origin ? `${origin}/` : undefined;

  const graph: Record<string, unknown>[] = [];

  if (homeUrl && logoUrl) {
    graph.push({
      "@type": ["Organization", "EducationalOrganization", "LocalBusiness"],
      "@id": `${homeUrl}#organization`,
      name: SITE_NAME,
      alternateName: "STEELWAVE",
      slogan: SITE_TAGLINE,
      description:
        "Authorized Tekla training center and structural steel detailing services. Student placement support, shop and erection drawings, QA, and fabrication release.",
      url: homeUrl,
      logo: { "@type": "ImageObject", url: logoUrl },
      image: logoUrl,
      telephone: PHONE_DISPLAY,
      email: EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.streetAddress,
        addressLocality: ADDRESS.addressLocality,
        addressRegion: ADDRESS.addressRegion,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.addressCountry,
      },
      areaServed: [
        { "@type": "City", name: "Tiruchirappalli" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "Country", name: "India" },
      ],
      priceRange: "$$",
      sameAs: [],
    });

    graph.push({
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: SITE_NAME,
      url: homeUrl,
      description:
        "Tekla training, structural steel detailing, and engineered steel solutions from Trichy, Tamil Nadu.",
      publisher: { "@id": `${homeUrl}#organization` },
      inLanguage: "en-IN",
    });

    graph.push({
      "@type": "WebPage",
      "@id": `${homeUrl}#webpage`,
      url: homeUrl,
      name: `${SITE_NAME} — Tekla training & structural steel detailing | Trichy`,
      isPartOf: { "@id": `${homeUrl}#website` },
      about: { "@id": `${homeUrl}#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: logoUrl },
    });
  }

  if (graph.length === 0) return null;

  const payload = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
