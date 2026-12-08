import { faq } from "@/content/home";
import { site } from "@/content/site";

/** Organization + SoftwareApplication + FAQPage structured data. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        url: site.url,
        // TODO: add logo URL, sameAs (social profiles) and contactPoint once {{PHONE}}/{{EMAIL}} are set.
      },
      {
        "@type": "SoftwareApplication",
        name: site.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        description: site.description,
        publisher: { "@id": `${site.url}/#org` },
        offers: {
          "@type": "Offer",
          price: "199",
          priceCurrency: "USD",
          priceSpecification: { "@type": "UnitPriceSpecification", price: "199", priceCurrency: "USD", unitCode: "MON" },
        },
        // Do not add aggregateRating until ratings are real.
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
