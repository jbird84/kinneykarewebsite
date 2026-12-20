import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { MessageIcon, PhoneIcon, PinIcon } from "../components/Icons";
import { SITE, ADDRESS_LINE, formatPrice } from "../lib/site";

export const metadata: Metadata = {
  title: "Book a Repair",
  description: `Call or text ${SITE.phone} to book computer or iPhone repair in ${SITE.address.city}, MO. Drop off by appointment or book a mobile visit.`,
  alternates: { canonical: "/contact" },
};

const card = "flex items-start gap-4 rounded-xl border border-line bg-surface p-6 transition-shadow hover:shadow-lg hover:shadow-ink/5";
const iconBox = "grid size-11 shrink-0 place-items-center rounded-lg bg-night text-sky";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <section className="tech-grid bg-night">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky">{SITE.hours}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Book a repair</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-night-muted">
              Call or text to set a time. Tell us the device and what it&apos;s doing, and whether you want to drop it
              off or have us come to you.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-2">
          <a href={SITE.phoneHref} className={card}>
            <span className={iconBox}><PhoneIcon /></span>
            <span>
              <span className="block font-semibold text-ink">Call</span>
              <span className="mt-1 block font-mono text-xl text-accent">{SITE.phone}</span>
            </span>
          </a>
          <a href={SITE.smsHref} className={card}>
            <span className={iconBox}><MessageIcon /></span>
            <span>
              <span className="block font-semibold text-ink">Text</span>
              <span className="mt-1 block font-mono text-xl text-accent">{SITE.phone}</span>
            </span>
          </a>
          <a href={`mailto:${SITE.email}`} className={card}>
            <span className={iconBox}>@</span>
            <span>
              <span className="block font-semibold text-ink">Email</span>
              <span className="mt-1 block break-all text-accent">{SITE.email}</span>
            </span>
          </a>
          <a href={SITE.mapsUrl} className={card}>
            <span className={iconBox}><PinIcon /></span>
            <span>
              <span className="block font-semibold text-ink">Shop (appointment only)</span>
              <span className="mt-1 block text-accent">{ADDRESS_LINE}</span>
            </span>
          </a>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="rounded-xl border border-line bg-surface p-7">
            <h2 className="text-xl font-semibold text-ink">Good to know</h2>
            <ul className="mt-4 space-y-2 leading-relaxed">
              <li>Diagnostic: <strong className="font-mono text-ink">{formatPrice(SITE.diagnosticFee)}</strong>. You get the repair price before we start.</li>
              <li>
                Mobile visit: <strong className="font-mono text-ink">{formatPrice(SITE.mobileVisitFee)}</strong> plus the
                diagnostic, anywhere within {SITE.radiusMiles} miles of {SITE.address.city}.
              </li>
              <li>The shop is appointment only. Please call or text before coming by.</li>
              <li>We repair Mac and Windows computers and iPhones. No tablets or Android devices.</li>
              <li>
                See what customers say in our{" "}
                <a href={SITE.mapsUrl} className="text-accent underline underline-offset-2">Google reviews</a>, or{" "}
                <a href={SITE.reviewUrl} className="text-accent underline underline-offset-2">leave one</a> after
                your repair.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
