import Image from "next/image";
import Link from "next/link";
import { SITE, ADDRESS_LINE } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-night-line bg-night text-on-night-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/images/logo.svg" alt="" width={40} height={40} />
            <span className="text-lg font-semibold text-on-night">{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Computer and iPhone repair in {SITE.address.city}, Missouri since {SITE.founded}.
          </p>
        </div>

        <div className="text-sm leading-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">Contact</p>
          <p className="mt-3">
            <a href={SITE.phoneHref} className="text-on-night hover:text-sky">{SITE.phone}</a>
          </p>
          <p>
            <a href={`mailto:${SITE.email}`} className="hover:text-on-night">{SITE.email}</a>
          </p>
          <p>
            <a href={SITE.mapsUrl} className="hover:text-on-night">{ADDRESS_LINE}</a>
          </p>
          <p>{SITE.hours}</p>
          <p>
            <a href={SITE.mapsUrl} className="hover:text-on-night">Google reviews</a>
            {" · "}
            <a href={SITE.reviewUrl} className="hover:text-on-night">Leave a review</a>
          </p>
        </div>

        <div className="text-sm leading-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">Repairs</p>
          <ul className="mt-3">
            <li><Link href="/computer-repair" className="hover:text-on-night">Computer repair</Link></li>
            <li><Link href="/iphone-repair" className="hover:text-on-night">iPhone repair</Link></li>
            <li><Link href="/#pricing" className="hover:text-on-night">Pricing</Link></li>
            <li><Link href="/contact" className="hover:text-on-night">Book a repair</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-night-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs sm:px-6">
          © {SITE.founded}–{new Date().getFullYear()} {SITE.name}. Serving {SITE.radiusMiles} miles around {SITE.address.city}, MO.
        </p>
      </div>
    </footer>
  );
}
