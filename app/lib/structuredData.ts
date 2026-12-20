import { SITE, formatPrice } from "./site";
import { FAQS, type Faq } from "./faq";
import { COMPUTER_SERVICES, IPHONE_SERVICES } from "./services";

/**
 * Search data (JSON-LD) that tells Google and AI tools who we are, where we
 * work and what we charge. Built from the same facts the pages show.
 */
const BUSINESS_ID = `${SITE.url}/#business`;

const MILES_TO_METERS = 1609.34;

export function businessData() {
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: SITE.name,
    description: `Mac, Windows and iPhone repair in ${SITE.address.city}, Missouri. Drop off by appointment or book a mobile visit within ${SITE.radiusMiles} miles.`,
    url: SITE.url,
    logo: `${SITE.url}/images/logo.png`,
    image: `${SITE.url}/images/logo.png`,
    telephone: "+1-636-362-4150",
    email: SITE.email,
    foundingDate: SITE.founded,
    founder: { "@type": "Person", name: SITE.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", ...SITE.center },
      geoRadius: Math.round(SITE.radiusMiles * MILES_TO_METERS),
    },
    hasMap: SITE.mapsUrl,
    sameAs: [SITE.mapsUrl, ...SITE.social],
    makesOffer: [
      {
        "@type": "Offer",
        name: "Diagnostic",
        price: String(SITE.diagnosticFee),
        priceCurrency: "USD",
        description: `Find out what's wrong with a computer or iPhone. ${formatPrice(SITE.diagnosticFee)}.`,
      },
      {
        "@type": "Offer",
        name: "Mobile visit",
        price: String(SITE.mobileVisitFee),
        priceCurrency: "USD",
        description: `We come to you within ${SITE.radiusMiles} miles of ${SITE.address.city}. Plus the diagnostic.`,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Repairs",
      itemListElement: [
        { "@type": "OfferCatalog", name: "Computer repair (Mac and Windows)", itemListElement: COMPUTER_SERVICES.map(serviceOffer) },
        { "@type": "OfferCatalog", name: "iPhone repair", itemListElement: IPHONE_SERVICES.map(serviceOffer) },
      ],
    },
  };
}

function serviceOffer(service: { name: string; detail: string }) {
  return {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.name, description: service.detail },
  };
}

function faqData(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessData(),
      { "@type": "WebSite", name: SITE.name, url: SITE.url, publisher: { "@id": BUSINESS_ID } },
      faqData(FAQS),
    ],
  };
}

/** For a service page: the service, tied back to the business. */
export function serviceStructuredData(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE.url}${path}`,
    provider: { "@id": BUSINESS_ID, "@type": "LocalBusiness", name: SITE.name },
    areaServed: businessData().areaServed,
  };
}

/** JSON for a <script> tag. `<` is escaped so the text can't close the tag early. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
