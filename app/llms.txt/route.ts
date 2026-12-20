import { SITE, TOWNS, ADDRESS_LINE, formatPrice } from "../lib/site";
import { COMPUTER_SERVICES, IPHONE_SERVICES } from "../lib/services";
import { FAQS } from "../lib/faq";

export const dynamic = "force-static";

// A plain-text summary for AI tools, built from the same facts as the pages.
export function GET() {
  const text = `# ${SITE.name}

> ${SITE.name} repairs Mac and Windows computers and iPhones in ${SITE.address.city}, Missouri, and within ${SITE.radiusMiles} miles. Drop off at the shop by appointment, or book a mobile visit. Owned by ${SITE.owner}, in business since ${SITE.founded}.

## Pricing

- Diagnostic: ${formatPrice(SITE.diagnosticFee)}. The customer gets the repair price before work starts.
- Mobile visit: ${formatPrice(SITE.mobileVisitFee)} plus the diagnostic.

## Computer repair (Mac and Windows, laptops and desktops)

${COMPUTER_SERVICES.map((s) => `- ${s.name}: ${s.detail}`).join("\n")}

## iPhone repair

${IPHONE_SERVICES.map((s) => `- ${s.name}: ${s.detail}`).join("\n")}

Not repaired: iPads, tablets, Android phones.

## Contact

- Phone (call or text): ${SITE.phone}
- Email: ${SITE.email}
- Shop: ${ADDRESS_LINE} (${SITE.hours.toLowerCase()})
- Service area: ${TOWNS.join(", ")}

## FAQ

${FAQS.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Pages

- ${SITE.url}/
- ${SITE.url}/computer-repair
- ${SITE.url}/iphone-repair
- ${SITE.url}/contact
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
