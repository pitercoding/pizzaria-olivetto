import { OPENING_HOURS, formatTime } from "@/lib/hours";
import {
  ADDRESS,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Metadata for a page other than the home page.
// The Open Graph object is complete on purpose: Next.js replaces the parent
// `openGraph` object instead of merging it, so each page must repeat the fields.
export function pageMetadata({ title, description, path }) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [OG_IMAGE],
      locale: "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

// schema.org "Restaurant" data for the home page.
// The opening hours come from src/lib/hours.js, the same data shown on the page.
export function buildRestaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    servesCuisine: "Italian",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressCountry: ADDRESS.country,
    },
    hasMenu: `${SITE_URL}/menu.pdf`,
    acceptsReservations: `${SITE_URL}/reservations`,
    openingHoursSpecification: OPENING_HOURS.filter((entry) => entry.open).map(
      (entry) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: entry.days.map((day) => DAY_NAMES[day]),
        opens: formatTime(entry.open),
        closes: formatTime(entry.close),
      })
    ),
  };
}

// Serializes JSON-LD for a <script> tag, escaping "<" so it cannot close the tag.
export function serializeJsonLd(data) {
  // "<" becomes the JSON escape for the same character (\u003c)
  return JSON.stringify(data).replace(/</g, String.fromCharCode(92) + "u003c");
}
