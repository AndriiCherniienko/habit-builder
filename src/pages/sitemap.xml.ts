import type { APIRoute } from "astro";
import { siteUrl } from "../config";

const pages = ["/", "/privacy/", "/support/", "/delete-account/"];

export const GET: APIRoute = () => {
  const urls = pages
    .map((path) => `  <url><loc>${new URL(path, siteUrl).href}</loc></url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
