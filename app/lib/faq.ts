import { SITE, ADDRESS_LINE, formatPrice } from "./site";

/**
 * Questions shown on the home page. The same list goes into the page's
 * search data and /llms.txt, so Google and AI tools quote these answers.
 */
export type Faq = { question: string; answer: string };

const diagnostic = formatPrice(SITE.diagnosticFee);
const visit = formatPrice(SITE.mobileVisitFee);

export const FAQS: Faq[] = [
  {
    question: "How much does a diagnostic cost?",
    answer: `${diagnostic}. We find out exactly what's wrong and tell you what the repair costs before we start.`,
  },
  {
    question: "Do you come to me?",
    answer: `Yes, anywhere within ${SITE.radiusMiles} miles of ${SITE.address.city}. A mobile visit is ${visit} to come out, plus the ${diagnostic} diagnostic.`,
  },
  {
    question: "Can I drop off my computer or iPhone?",
    answer: `Yes, by appointment. Our shop is at ${ADDRESS_LINE}. Call or text ${SITE.phone} to set a time.`,
  },
  {
    question: "What are your hours?",
    answer: `${SITE.hours}. Call or text ${SITE.phone} and we'll find a time that works.`,
  },
  {
    question: "Do you fix Macs?",
    answer: "Yes. We repair Mac and Windows computers, laptops and desktops.",
  },
  {
    question: "What iPhone repairs do you do?",
    answer: "Screen replacements, batteries and charging ports. Call with your model and what's wrong.",
  },
  {
    question: "Do you fix Android phones or iPads?",
    answer: "No. We only repair computers and iPhones.",
  },
  {
    question: "What areas do you serve?",
    answer: `${SITE.address.city}, Missouri and everywhere within ${SITE.radiusMiles} miles, including Desloge, Park Hills, Farmington, Potosi, De Soto, Hillsboro, Festus, Ste. Genevieve and Fredericktown.`,
  },
];
