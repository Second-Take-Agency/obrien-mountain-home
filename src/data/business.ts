// Single source of truth for the business's name, address and phone (NAP) and
// its off-site profiles. Every page, the footer and all structured data read
// from here, so the address can never drift between pages again.
//
// The address matches the Google Business Profile exactly (checked 2026-12-10):
// "1304 East St, Redding, CA 96003", plus code HJP6+M7.

export const BUSINESS = {
  name: "O'Brien Mountain Home",
  // The name the Google Business Profile is listed under.
  gbpName: "Obrien Mountain Home Decking and Siding",
  url: "https://obrienmountainhome.com",
  telephone: "+15309997495",
  phoneDisplay: "(530) 999-7495",
  email: "admin@obrienmountainhome.com",
  license: "1135995",
  logo: "https://obrienmountainhome.com/images/site/99cdc4bc.jpg",
  address: {
    streetAddress: "1304 East St",
    addressLocality: "Redding",
    addressRegion: "CA",
    postalCode: "96003",
    addressCountry: "US",
  },
  // Centre of the GBP plus code HJP6+M7 (Redding, CA).
  geo: { latitude: 40.58669, longitude: -122.38931 },
  // GBP hours: 9 AM-6 PM, seven days a week.
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "18:00" },
} as const;

export const ADDRESS_ONE_LINE = `${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion} ${BUSINESS.address.postalCode}`;

// Google Business Profile, by CID (taken from the listing's own Maps URL).
export const GBP_URL = "https://maps.google.com/?cid=12902506597741023963";
export const GBP_REVIEW_URL = "https://g.page/r/CdvSfOZj6Q6zEBM/review";
export const FACEBOOK_URL = "https://www.facebook.com/obrienmountainhome";

// Profiles that list this business. Used for schema "sameAs" (ties the site to
// the same business everywhere it is listed) and the "Find us on" links.
export const PROFILES: { name: string; url: string }[] = [
  { name: "Google", url: GBP_URL },
  { name: "Facebook", url: FACEBOOK_URL },
  { name: "ShastaBiz", url: "https://shastabiz.com/listings/obrien-mountain-home-decking-siding" },
  { name: "GuildQuality", url: "https://www.guildquality.com/pro/obrien-mountain-home-decking-and-siding-2" },
  { name: "BuildZoom", url: "https://www.buildzoom.com/contractor/obrien-mountain-home-decking-and-siding" },
  { name: "CSLB License", url: "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=1135995" },
];

export const SAME_AS = PROFILES.map(p => p.url);

export const AREAS_SERVED = [
  "Redding", "Shasta Lake", "Anderson", "Cottonwood", "Palo Cedro",
  "Red Bluff", "Chico", "Oroville", "Paradise", "Magalia", "Mount Shasta",
];

export const POSTAL_ADDRESS = { "@type": "PostalAddress", ...BUSINESS.address };

/**
 * The business entity for JSON-LD. GeneralContractor is the most specific
 * schema.org type that fits (a subtype of HomeAndConstructionBusiness and
 * LocalBusiness). Pages reference it by @id, so Google sees one business.
 */
export const BUSINESS_ID = `${BUSINESS.url}/#business`;

export const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": BUSINESS_ID,
  name: BUSINESS.name,
  alternateName: BUSINESS.gbpName,
  url: BUSINESS.url,
  logo: BUSINESS.logo,
  image: BUSINESS.logo,
  telephone: BUSINESS.telephone,
  email: BUSINESS.email,
  address: POSTAL_ADDRESS,
  geo: { "@type": "GeoCoordinates", ...BUSINESS.geo },
  hasMap: GBP_URL,
  priceRange: "$$",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: BUSINESS.hours.days, opens: BUSINESS.hours.opens, closes: BUSINESS.hours.closes },
  ],
  areaServed: AREAS_SERVED.map(name => ({ "@type": "City", name: `${name}, CA` })),
  knowsAbout: ["Deck building", "Deck repair", "Composite decking", "Steel deck framing", "Siding installation", "James Hardie siding", "Wildfire home hardening", "Ember-resistant vents"],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: `California Contractor License #${BUSINESS.license}`,
    recognizedBy: { "@type": "GovernmentOrganization", name: "Contractors State License Board" },
  },
  sameAs: SAME_AS,
};

/** Short reference used as "provider" inside Service schemas. */
export const BUSINESS_REF = { "@type": "GeneralContractor", "@id": BUSINESS_ID, name: BUSINESS.name, telephone: BUSINESS.telephone, url: BUSINESS.url, address: POSTAL_ADDRESS };
