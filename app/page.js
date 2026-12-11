import { JsonLd } from "@/components/JsonLd";
import {
  ContactSection,
  Hero,
  HowIWork,
  Pricing,
  ToolMarquee,
  WorkStack,
} from "@/components/sections";
import { packages, pilot, services, showPrices } from "@/data/services";
import { SITE_NAME, SITE_URL, absolute, personSchema } from "@/utils/seo";

/** "$1,600" → 1600; "$600 – $1,000" → [600, 1000]. */
const amounts = (price) => price.match(/[\d,]+/g)?.map((n) => Number(n.replace(/,/g, ""))) ?? [];

function offers() {
  if (!showPrices) return undefined;
  const [min, max] = amounts(pilot.price);
  return [
    {
      "@type": "Offer",
      name: pilot.name,
      description: `${pilot.body} ${pilot.cadence}.`,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: min,
        maxPrice: max ?? min,
      },
    },
    ...packages.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      description: `${pkg.cadence}: ${pkg.includes.join(", ")}.`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceCurrency: "USD",
        price: amounts(pkg.price)[0],
        unitText: "MONTH",
      },
    })),
  ];
}

const structuredData = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": absolute("/#person") },
    },
    personSchema(),
    {
      "@type": "ProfessionalService",
      "@id": absolute("/#service"),
      name: `${SITE_NAME}, backend and AI development`,
      url: SITE_URL,
      provider: { "@id": absolute("/#person") },
      areaServed: "Worldwide",
      serviceType: services.map((service) => service.title),
      makesOffer: offers(),
    },
  ],
};

/**
 * The home page, in the order of the design plan: hero, tool marquee,
 * selected work (pinned stack), how I work (dark section), pricing, contact.
 * Each section owns its markup, styles and section-specific motion.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <ToolMarquee />
      <WorkStack />
      <HowIWork />
      <Pricing />
      <ContactSection />
    </>
  );
}
