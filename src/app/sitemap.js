import { PAGE_PATHS, SITE_URL } from "@/lib/site";

export default function sitemap() {
  return PAGE_PATHS.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
  }));
}
