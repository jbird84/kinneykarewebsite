import type { Faq } from "../lib/faq";

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
            <span
              aria-hidden="true"
              className="mt-0.5 font-mono text-xl leading-none text-accent transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
