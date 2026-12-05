import { describe, it, expect } from "vitest";
import { buildRestaurantJsonLd, pageMetadata, serializeJsonLd } from "./seo";
import { OPENING_HOURS } from "./hours";
import { PAGE_PATHS } from "./site";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("pageMetadata", () => {
  const meta = pageMetadata({
    title: "Galeria",
    description: "Fotos do restaurante.",
    path: "/gallery",
  });

  it("sets the canonical URL of the page, not the home page", () => {
    expect(meta.alternates.canonical).toBe("/gallery");
  });

  it("keeps the short title, so the layout template adds the site name", () => {
    expect(meta.title).toBe("Galeria");
  });

  it("repeats the full Open Graph data, because Next.js does not merge it", () => {
    expect(meta.openGraph).toMatchObject({
      title: "Galeria | Pizzaria Olivetto",
      description: "Fotos do restaurante.",
      url: "/gallery",
      siteName: "Pizzaria Olivetto",
      locale: "pt_BR",
    });
    expect(meta.openGraph.images).toHaveLength(1);
    expect(meta.twitter.title).toBe("Galeria | Pizzaria Olivetto");
  });
});

describe("buildRestaurantJsonLd", () => {
  const data = buildRestaurantJsonLd();

  it("describes a Restaurant", () => {
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("Restaurant");
    expect(data.address.streetAddress).toBe("Av. Pres. Vargas, 590");
  });

  it("lists only the days the restaurant is open, using the shared opening hours", () => {
    const openEntries = OPENING_HOURS.filter((entry) => entry.open);
    expect(data.openingHoursSpecification).toHaveLength(openEntries.length);

    const days = data.openingHoursSpecification.flatMap((s) => s.dayOfWeek);
    expect(days).not.toContain("Monday");
    expect(days).toHaveLength(6);
  });

  it("writes midnight as 00:00, never 24:00", () => {
    const weekend = data.openingHoursSpecification.find((s) =>
      s.dayOfWeek.includes("Friday")
    );
    expect(weekend).toMatchObject({
      dayOfWeek: ["Friday", "Saturday"],
      opens: "17:00",
      closes: "00:00",
    });
    expect(JSON.stringify(data)).not.toContain("24:00");
  });

  it("uses absolute URLs", () => {
    expect(data.url).toMatch(/^https:\/\//);
    expect(data.image).toMatch(/^https:\/\/.+\/og-image\.jpg$/);
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so the data cannot close the script tag", () => {
    const text = serializeJsonLd({ name: "</script><b>" });
    expect(text).not.toContain("<");
    expect(JSON.parse(text).name).toBe("</script><b>");
  });
});

describe("sitemap and robots", () => {
  it("lists every public page with an absolute URL", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(PAGE_PATHS.length);
    urls.forEach((url) => expect(url).toMatch(/^https:\/\//));
    expect(urls.some((url) => url.endsWith("/reservations"))).toBe(true);
  });

  it("points robots.txt to the sitemap", () => {
    expect(robots().sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
