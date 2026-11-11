import type { APIRoute } from "astro";
import { siteUrl } from "../config";

export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /
Disallow: /listing/
Disallow: /screenshots/

Sitemap: ${new URL("/sitemap.xml", siteUrl).href}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
