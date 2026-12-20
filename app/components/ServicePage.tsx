import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import CallButtons from "./CallButtons";
import { CheckIcon } from "./Icons";
import { SITE, TOWNS, formatPrice } from "../lib/site";
import type { Service } from "../lib/services";
import { jsonLd, serviceStructuredData } from "../lib/structuredData";

type Props = {
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  services: Service[];
  /** Short note under the list, e.g. which devices we don't take */
  note: string;
  /** Plain-text summary for the search data */
  summary: string;
};

/** Shared layout for /computer-repair and /iphone-repair. */
export default function ServicePage({ path, eyebrow, title, intro, services, note, summary }: Props) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceStructuredData(title, summary, path)) }}
      />
      <SiteHeader />

      <main className="flex-1">
        <section className="tech-grid bg-night">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky">{eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-night-muted">{intro}</p>
            <div className="mt-8">
              <CallButtons onDark />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">What we fix</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.name} className="rounded-xl border border-line bg-surface p-5">
                  <h3 className="flex items-start gap-2.5 font-semibold text-ink">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                    {service.name}
                  </h3>
                  <p className="mt-2 pl-[26px] text-[15px] leading-relaxed">{service.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">{note}</p>
          </div>

          <aside className="h-fit rounded-xl border border-night-line bg-night p-7 text-on-night-muted">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-sky">Pricing</h2>
            <dl className="mt-5 space-y-4 font-mono">
              <div className="flex items-baseline justify-between gap-4">
                <dt>Diagnostic</dt>
                <dd className="text-2xl font-semibold text-white">{formatPrice(SITE.diagnosticFee)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt>Mobile visit</dt>
                <dd className="text-2xl font-semibold text-white">+{formatPrice(SITE.mobileVisitFee)}</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-night-line pt-5 text-[15px] leading-relaxed">
              You get the repair price before we start. Drop off at our {SITE.address.city} shop by appointment, or
              we come to you within {SITE.radiusMiles} miles.
            </p>
            <p className="mt-4 text-sm">
              Serving {TOWNS.slice(0, 8).join(", ")} and more.{" "}
              <Link href="/#area" className="text-sky underline underline-offset-2">See the area</Link>
            </p>
          </aside>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
