import { CONTACT, instagramLink } from "@/lib/contact";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#pet-sitting-service`,
    name: `${CONTACT.name} | Pet Sitter & Dog Walker`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    telephone: `+${CONTACT.whatsappNumber}`,
    sameAs: [instagramLink],
    areaServed: {
      "@type": "City",
      name: CONTACT.region,
    },
    availableLanguage: "Portuguese",
    serviceType: [
      "Pet Sitting",
      "Dog Walking",
      "Cuidado domiciliar de pets",
      "Administração de medicamentos",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
