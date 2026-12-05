// Site-wide constants used by the metadata, the sitemap and the structured data.

// Public address of the site. Set NEXT_PUBLIC_SITE_URL to use a custom domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://pizzaria-olivetto.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Pizzaria Olivetto";

export const SITE_DESCRIPTION =
  "Um pedaço da Itália no centro do Rio de Janeiro. Pizzas artesanais no forno a lenha, ingredientes frescos e um ambiente acolhedor.";

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Pizza artesanal da Pizzaria Olivetto",
};

export const ADDRESS = {
  street: "Av. Pres. Vargas, 590",
  city: "Rio de Janeiro",
  country: "BR",
};

// Public pages, used by the sitemap
export const PAGE_PATHS = ["/", "/gallery", "/reservations", "/contact"];
