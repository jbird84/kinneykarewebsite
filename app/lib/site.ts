/**
 * The business facts every page, the search data and /llms.txt read from.
 * Change a price, the phone or the address here and it changes everywhere.
 */
export const SITE = {
  name: "KinneyKare",
  url: "https://kinneykare.com",
  owner: "Josh Kinney",
  founded: "2017",
  phone: "(636) 362-4150",
  phoneHref: "tel:+16363624150",
  smsHref: "sms:+16363624150",
  email: "joshkinney@kinneykare.com",
  address: {
    street: "7560 House Rd",
    city: "Bonne Terre",
    state: "MO",
    zip: "63628",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=7560+House+Rd+Bonne+Terre+MO+63628",
  hours: "By appointment only",
  radiusMiles: 35,
  // Bonne Terre's town center, the middle of the service radius
  center: { latitude: 37.9231, longitude: -90.5554 },
  diagnosticFee: 85,
  mobileVisitFee: 85,
  social: [
    "https://www.facebook.com/kinneykare4",
    "https://twitter.com/KareKinney",
  ],
} as const;

export const ADDRESS_LINE = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}`;

// Towns inside the 35-mile radius, nearest first
export const TOWNS = [
  "Bonne Terre",
  "Desloge",
  "Leadington",
  "Park Hills",
  "Leadwood",
  "Bismarck",
  "Farmington",
  "Potosi",
  "De Soto",
  "Hillsboro",
  "Festus",
  "Ironton",
  "Pevely",
  "Herculaneum",
  "Ste. Genevieve",
  "Fredericktown",
];

export const formatPrice = (dollars: number) => `$${dollars}`;
