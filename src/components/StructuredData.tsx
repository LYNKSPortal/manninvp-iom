import { siteConfig } from "@/lib/siteConfig";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VeterinaryCare",
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.businessName,
        url: siteConfig.url,
        telephone: siteConfig.phoneIntl,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Crosby",
          addressRegion: "Isle of Man",
          addressCountry: "IM",
        },
        areaServed: "Isle of Man",
        sameAs: [siteConfig.socialLinks.facebook].filter(Boolean),
        openingHoursSpecification: siteConfig.openingHours
          .filter((row) => row.hours !== "Closed")
          .map((row) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: row.day,
            description: row.hours,
          })),
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#practitioner`,
        name: siteConfig.practitioner.name,
        jobTitle: "Veterinary Physiotherapist",
        worksFor: { "@id": `${siteConfig.url}/#business` },
        description: siteConfig.practitioner.bio.join(" "),
      },
      {
        "@type": "Service",
        name: "Canine Physiotherapy",
        provider: { "@id": `${siteConfig.url}/#business` },
        areaServed: "Isle of Man",
        url: `${siteConfig.url}/canine-physiotherapy`,
      },
      {
        "@type": "Service",
        name: "Equine Physiotherapy",
        provider: { "@id": `${siteConfig.url}/#business` },
        areaServed: "Isle of Man",
        url: `${siteConfig.url}/equine-physiotherapy`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
