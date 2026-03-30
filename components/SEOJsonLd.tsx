import { site } from "@/content/site";

export function SEOJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": site.name,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "description": site.description,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "EUR",
      "description": "Demander une démonstration et un devis selon modules et périmètre."
    },
    "publisher": { "@type": "Organization", "name": "Direct Medical" },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
