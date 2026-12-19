import type { MetadataRoute } from "next";
import { ABROAD_COUNTRIES, GCC_COUNTRIES } from "@/config/gcc";
import { INDIA_CITIES } from "@/config/india-cities";
import { MARCOS_SERVICES } from "@/data/services";
import { authorPath, MARCOS_AUTHORS } from "@/lib/authors";
import { getBlogSummaries } from "@/lib/blogs";
import { blogSitemapEntries } from "@/lib/blog-sitemap";
import { absoluteUrl } from "@/lib/site";

// Rebuild periodically so newly published articles enter the sitemap without a redeploy.
export const revalidate = 300;

// Genuine per-route modification dates (Google Search Central lastmod hygiene:
// never stamp unchanged static pages with today's date).
const UPDATED_DEC_20_PRICE_ACTION = new Date("2026-12-19T19:30:00.000Z");
const UPDATED_DEC_18_SERVICES_AI = new Date("2026-12-17T19:30:00.000Z");
const UPDATED_DEC_14_HIGH_TICKET = new Date("2026-12-14T09:30:00.000Z");
const UPDATED_DEC_10_RELEASE = new Date("2026-12-10T08:00:00.000Z");
const UPDATED_DEC_09_GLOBAL = new Date("2026-12-09T12:30:00.000Z");
const UPDATED_DEC_09_INDIA = new Date("2026-12-09T10:15:00.000Z");
const UPDATED_DEC_04_EVERGREEN = new Date("2026-12-04T09:00:00.000Z");

const ROUTE_LAST_MOD: Readonly<Record<string, Date>> = {
  "": UPDATED_DEC_20_PRICE_ACTION,
  "/services": UPDATED_DEC_18_SERVICES_AI,
  "/insights": UPDATED_DEC_20_PRICE_ACTION,
  "/funded-account-guide": UPDATED_DEC_10_RELEASE,
  "/get-funded": UPDATED_DEC_10_RELEASE,
  "/trading-community": UPDATED_DEC_14_HIGH_TICKET,
  "/trading-education": UPDATED_DEC_14_HIGH_TICKET,
  "/india": UPDATED_DEC_09_INDIA,
  "/kerala": UPDATED_DEC_14_HIGH_TICKET,
  "/gcc": UPDATED_DEC_09_GLOBAL,
  "/abroad": UPDATED_DEC_09_GLOBAL,
  "/faq": UPDATED_DEC_09_GLOBAL,
  "/social": UPDATED_DEC_09_GLOBAL,
};

function lastModForRoute(route: string): Date {
  if (ROUTE_LAST_MOD[route]) return ROUTE_LAST_MOD[route];
  if (route.startsWith("/india/")) return UPDATED_DEC_09_INDIA;
  if (route.startsWith("/gcc/") || route.startsWith("/abroad/")) {
    return UPDATED_DEC_09_GLOBAL;
  }
  return UPDATED_DEC_04_EVERGREEN;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/services",
    ...MARCOS_SERVICES.map((service) => `/services/${service.slug}`),
    "/join",
    "/indicators",
    "/team",
    "/story",
    "/method",
    "/social",
    "/insights",
    "/editorial-standards",
    "/trading-community",
    "/trading-education",
    "/india",
    ...INDIA_CITIES.map((city) => `/india/${city.slug}`),
    "/kerala",
    "/gcc",
    ...GCC_COUNTRIES.map((country) => `/gcc/${country.slug}`),
    "/abroad",
    ...ABROAD_COUNTRIES.map((country) => `/abroad/${country.slug}`),
    "/get-funded",
    "/faq",
    "/funded-account-guide",
  ].map((route) => ({
    url: absoluteUrl(route || "/"),
    lastModified: route.startsWith("/services")
      ? UPDATED_DEC_18_SERVICES_AI
      : lastModForRoute(route),
    changeFrequency:
      route === "" || route === "/insights" || route === "/services"
        ? ("weekly" as const)
        : ("monthly" as const),
    priority:
      route === ""
        ? 1
        : route === "/services" ||
            route === "/insights" ||
            route === "/trading-community" ||
            route === "/trading-education" ||
            route === "/funded-account-guide" ||
            route === "/kerala" ||
            route === "/india" ||
            route === "/gcc" ||
            route === "/abroad" ||
            route === "/get-funded" ||
            route === "/join"
          ? 0.9
          : route.startsWith("/services/") ||
              route.startsWith("/gcc/") ||
              route.startsWith("/abroad/") ||
              route.startsWith("/india/")
            ? 0.85
            : 0.8,
  }));

  const authors = MARCOS_AUTHORS.map((author) => ({
    url: absoluteUrl(authorPath(author.slug)),
    lastModified: UPDATED_DEC_04_EVERGREEN,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const posts = await getBlogSummaries();
  const blogEntries = blogSitemapEntries(posts);

  return [...routes, ...authors, ...blogEntries];
}
