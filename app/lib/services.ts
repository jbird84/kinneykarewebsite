/** What we fix. The home page, the service pages and the search data share these lists. */
export type Service = { name: string; detail: string };

export const COMPUTER_SERVICES: Service[] = [
  { name: "Virus and malware removal", detail: "Clean out the infection, then set up protection so it doesn't come back." },
  { name: "Slow computer", detail: "Find what's dragging it down and get it running quick again." },
  { name: "Won't turn on or keeps crashing", detail: "Blue screens, boot loops and dead machines, diagnosed and fixed." },
  { name: "Cracked screens and keyboards", detail: "Laptop screens and keyboards replaced." },
  { name: "Batteries", detail: "New batteries for laptops that won't charge or hold a charge." },
  { name: "Hardware upgrades", detail: "Faster storage and more memory for a computer you want to keep." },
  { name: "Operating system updates", detail: "macOS and Windows installed, updated or reinstalled." },
  { name: "Software and drivers", detail: "Programs installed and driver problems fixed." },
];

export const IPHONE_SERVICES: Service[] = [
  { name: "Screen replacement", detail: "Cracked, shattered or unresponsive screens replaced." },
  { name: "Battery replacement", detail: "For iPhones that die early or shut off on their own." },
  { name: "Charging port repair", detail: "For iPhones that won't charge or only charge at an angle." },
];
