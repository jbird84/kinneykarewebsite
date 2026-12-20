import type { Metadata } from "next";
import ServicePage from "../components/ServicePage";
import { SITE } from "../lib/site";
import { IPHONE_SERVICES } from "../lib/services";

const DESCRIPTION = `iPhone repair in ${SITE.address.city}, MO: screen replacement, batteries and charging ports. $${SITE.diagnosticFee} diagnostic, drop off or mobile visit within ${SITE.radiusMiles} miles.`;

export const metadata: Metadata = {
  title: `iPhone Screen and Battery Repair in ${SITE.address.city}, MO`,
  description: DESCRIPTION,
  alternates: { canonical: "/iphone-repair" },
};

export default function IphoneRepairPage() {
  return (
    <ServicePage
      path="/iphone-repair"
      eyebrow="iPhone only"
      title={`iPhone repair in ${SITE.address.city}, Missouri`}
      intro="Cracked screen, dying battery or a phone that won't charge. We only work on iPhones, so we know them well."
      services={IPHONE_SERVICES}
      note="Not sure what's wrong? Call or text with your iPhone model and what it's doing. We don't repair iPads or Android phones."
      summary={DESCRIPTION}
    />
  );
}
