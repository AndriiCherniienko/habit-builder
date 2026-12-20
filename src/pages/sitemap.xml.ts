import type { APIRoute } from "astro";
import { siteUrl } from "../config";

const homeEn = new URL("/", siteUrl).href;
const homeUk = new URL("/uk/", siteUrl).href;

const pages = ["/", "/uk/", "/privacy/", "/terms/", "/support/", "/delete-account/"];

const alternateLinks = [
  `    <xhtml:link rel="alternate" hreflang="en" href="${homeEn}"/>`,
  `    <xhtml:link rel="alternate" hreflang="uk" href="${homeUk}"/>`,
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${homeEn}"/>`,
].join("\n");

export const GET: APIRoute = () => {
  const urls = pages
    .map((path) => {
      const loc = new URL(path, siteUrl).href;
      const links = path === "/" || path === "/uk/" ? `\n${alternateLinks}` : "";
      return `  <url>\n    <loc>${loc}</loc>${links}\n  </url>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
