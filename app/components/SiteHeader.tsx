import Image from "next/image";
import Link from "next/link";
import { SITE } from "../lib/site";
import { PhoneIcon } from "./Icons";

const NAV = [
  { href: "/computer-repair", label: "Computer Repair" },
  { href: "/iphone-repair", label: "iPhone Repair" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-night-line bg-night/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/images/logo-96.png" alt="" width={36} height={36} priority />
          <span className="text-[17px] font-semibold tracking-tight text-on-night">{SITE.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm text-on-night-muted">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-on-night">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={SITE.phoneHref}
          className="inline-flex items-center gap-2 rounded-lg bg-sky px-3.5 py-2 text-sm font-semibold text-night transition-colors hover:bg-[#6cc9ff]"
        >
          <PhoneIcon className="size-4" />
          <span className="hidden sm:inline">{SITE.phone}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </div>

      {/* Phones: the links get their own row */}
      <nav aria-label="Main" className="border-t border-night-line md:hidden">
        <ul className="mx-auto flex max-w-6xl justify-between px-4 text-[13px] text-on-night-muted">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block py-2.5 hover:text-on-night">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
