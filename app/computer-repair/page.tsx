import type { Metadata } from "next";
import ServicePage from "../components/ServicePage";
import { SITE } from "../lib/site";
import { COMPUTER_SERVICES } from "../lib/services";

const DESCRIPTION = `Mac and Windows computer repair in ${SITE.address.city}, MO: virus removal, slow computers, screens, batteries and upgrades. $${SITE.diagnosticFee} diagnostic, drop off or mobile visit.`;

export const metadata: Metadata = {
  title: `Computer Repair in ${SITE.address.city}, MO (Mac and Windows)`,
  description: DESCRIPTION,
  alternates: { canonical: "/computer-repair" },
};

export default function ComputerRepairPage() {
  return (
    <ServicePage
      path="/computer-repair"
      eyebrow="Mac · Windows · laptops · desktops"
      title={`Computer repair in ${SITE.address.city}, Missouri`}
      intro="Slow, infected, cracked or won't turn on. We fix Mac and Windows laptops and desktops, at our shop or at your place."
      services={COMPUTER_SERVICES}
      note="We repair computers and iPhones only. No tablets or Android devices."
      summary={DESCRIPTION}
    />
  );
}
