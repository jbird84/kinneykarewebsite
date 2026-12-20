import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import CallButtons from "./components/CallButtons";
import FaqList from "./components/FaqList";
import { ArrowIcon, CheckIcon, LaptopIcon, PinIcon, SmartphoneIcon, StarIcon } from "./components/Icons";
import { SITE, TOWNS, ADDRESS_LINE, formatPrice } from "./lib/site";
import { COMPUTER_SERVICES, IPHONE_SERVICES } from "./lib/services";
import { FAQS } from "./lib/faq";
import { homeStructuredData, jsonLd } from "./lib/structuredData";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const diagnostic = formatPrice(SITE.diagnosticFee);
const visit = formatPrice(SITE.mobileVisitFee);
const visitTotal = formatPrice(SITE.diagnosticFee + SITE.mobileVisitFee);

const STEPS = [
  { title: "Book a time", body: `Call or text ${SITE.phone}. Tell us what's going on and pick drop-off or a visit.` },
  { title: "Drop off or we come to you", body: `Bring it to the shop by appointment, or we come to you within ${SITE.radiusMiles} miles.` },
  { title: "Diagnose and quote", body: `For ${diagnostic} we find exactly what's wrong and tell you what the fix costs.` },
  { title: "Fixed", body: "You say go, we fix it and you get it back working." },
];

const eyebrow = "font-mono text-xs uppercase tracking-[0.22em] text-accent";
const sectionTitle = "mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl";
const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors";

export default function Home() {
  return (
    <>
      {/* Who we are, prices and FAQ for Google and AI tools */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeStructuredData()) }} />

      <SiteHeader />

      <main className="flex-1">
        {/* HERO */}
        <section className="tech-grid bg-night text-on-night">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky">
                {SITE.address.city}, MO · Since {SITE.founded}
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
                Computer and iPhone repair, <span className="text-sky">done right.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-night-muted">
                Mac, Windows and iPhone repair in {SITE.address.city} and everywhere within{" "}
                {SITE.radiusMiles} miles. Drop it off by appointment, or we come to you.
              </p>
              <div className="mt-9">
                <CallButtons onDark />
              </div>
            </div>

            {/* Prices, shown as a terminal readout */}
            <div className="overflow-hidden rounded-xl border border-night-line bg-night-raised shadow-2xl shadow-black/40">
              <div className="flex items-center gap-2 border-b border-night-line px-4 py-3">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-xs text-on-night-muted">kinneykare — pricing</span>
              </div>
              <div className="space-y-4 p-6 font-mono text-sm sm:text-[15px]">
                <p className="text-on-night-muted">
                  <span className="text-sky">$</span> kinneykare --pricing
                </p>
                <dl className="space-y-4">
                  <div className="flex items-baseline gap-3">
                    <dt className="text-on-night">diagnostic</dt>
                    <span aria-hidden="true" className="flex-1 border-b border-dashed border-night-line" />
                    <dd className="text-2xl font-semibold text-sky">{diagnostic}</dd>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <dt className="text-on-night">mobile visit</dt>
                    <span aria-hidden="true" className="flex-1 border-b border-dashed border-night-line" />
                    <dd className="text-2xl font-semibold text-sky">+{visit}</dd>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <dt className="text-on-night">repair</dt>
                    <span aria-hidden="true" className="flex-1 border-b border-dashed border-night-line" />
                    <dd className="text-on-night-muted">quoted before we start</dd>
                  </div>
                </dl>
                <p className="pt-2 text-on-night-muted">
                  <span className="text-[#28c840]">✓</span> Mac · Windows · iPhone
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE FIX */}
        <section id="repairs" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className={eyebrow}>What we fix</p>
          <h2 className={sectionTitle}>Computers and iPhones. That&apos;s it.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Focusing on two things means we know them inside and out. No Android phones, no tablets.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <ServiceCard
              href="/computer-repair"
              icon={<LaptopIcon className="size-6" />}
              title="Computer repair"
              subtitle="Mac and Windows · laptops and desktops"
              items={COMPUTER_SERVICES.slice(0, 6).map((s) => s.name)}
            />
            <ServiceCard
              href="/iphone-repair"
              icon={<SmartphoneIcon className="size-6" />}
              title="iPhone repair"
              subtitle="Screens, batteries and charging ports"
              items={IPHONE_SERVICES.map((s) => s.name)}
            />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className={eyebrow}>How it works</p>
            <h2 className={sectionTitle}>Four steps, no runaround.</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="border-t-2 border-sky pt-5">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 leading-relaxed">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20">
          <p className={eyebrow}>Pricing</p>
          <h2 className={sectionTitle}>Straight pricing, up front.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <PriceCard
              label="At the shop"
              price={diagnostic}
              caption="diagnostic"
              points={[
                "Drop off by appointment",
                `${SITE.address.city} shop`,
                "Repair price before we start",
              ]}
            />
            <PriceCard
              label="We come to you"
              price={visitTotal}
              caption={`${visit} visit + ${diagnostic} diagnostic`}
              points={[
                `Anywhere within ${SITE.radiusMiles} miles`,
                "Home or business",
                "Repair price before we start",
              ]}
            />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-28 border-y border-line bg-surface">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[1fr_1.3fr]">
            <div>
              <p className={eyebrow}>About</p>
              <h2 className={sectionTitle}>Local repair since {SITE.founded}.</h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed">
              <p>
                {SITE.name} is {SITE.owner}&apos;s repair shop in {SITE.address.city}, Missouri. Since{" "}
                {SITE.founded} we&apos;ve been fixing computers and iPhones for people and small businesses
                across the area.
              </p>
              <p>
                No shipping your device off and waiting weeks. You talk to the person who fixes it, you know the
                price before any work starts, and you get it back working.
              </p>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6 sm:pt-20">
          <div className="flex flex-col gap-6 rounded-xl border border-line bg-surface p-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className={eyebrow}>Reviews</p>
              <h2 className="mt-3 flex items-center gap-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                <span className="flex text-sky" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="size-5 fill-current" />
                  ))}
                </span>
                See what customers say on Google.
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed">
                Read reviews from people we&apos;ve helped around {SITE.address.city}. Had a repair with us? A
                quick review helps your neighbors find us.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href={SITE.mapsUrl} className={`${button} bg-sky text-night hover:bg-[#6cc9ff]`}>
                Read our reviews
              </a>
              <a href={SITE.reviewUrl} className={`${button} border border-line bg-background text-ink hover:border-muted`}>
                Leave a review
              </a>
            </div>
          </div>
        </section>

        {/* SERVICE AREA */}
        <section id="area" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20">
          <p className={eyebrow}>Service area</p>
          <h2 className={sectionTitle}>Within {SITE.radiusMiles} miles of {SITE.address.city}.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Mobile visits anywhere in the radius. Not sure if you&apos;re in it? Call or text and ask.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {TOWNS.map((town) => (
              <li
                key={town}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-ink"
              >
                <PinIcon className="size-3.5 text-accent" />
                {town}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            Shop: <a href={SITE.mapsUrl} className="text-accent underline-offset-2 hover:underline">{ADDRESS_LINE}</a>{" "}
            · {SITE.hours.toLowerCase()}
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
            <p className={eyebrow}>FAQ</p>
            <h2 className={sectionTitle}>Questions, answered.</h2>
            <div className="mt-10">
              <FaqList faqs={FAQS} />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="tech-grid bg-night">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Something not working?</h2>
              <p className="mt-3 text-lg text-on-night-muted">Call or text to book. {SITE.hours}.</p>
            </div>
            <CallButtons onDark />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

function ServiceCard({
  href,
  icon,
  title,
  subtitle,
  items,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  items: string[];
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-xl border border-line bg-surface p-7 transition-shadow hover:shadow-lg hover:shadow-ink/5"
    >
      <span className="grid size-11 place-items-center rounded-lg bg-night text-sky">{icon}</span>
      <h3 className="mt-5 text-2xl font-semibold text-ink">{title}</h3>
      <p className="mt-1 text-muted">{subtitle}</p>
      <ul className="mt-6 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>
      <span className="mt-7 inline-flex items-center gap-1.5 font-semibold text-accent">
        See {title.toLowerCase()} <ArrowIcon className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function PriceCard({
  label,
  price,
  caption,
  points,
}: {
  label: string;
  price: string;
  caption: string;
  points: string[];
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-7">
      <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-muted">{label}</h3>
      <p className="mt-4 font-mono text-5xl font-semibold tracking-tight text-ink">{price}</p>
      <p className="mt-1 text-muted">{caption}</p>
      <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2.5">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
