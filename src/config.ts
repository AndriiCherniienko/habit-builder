/**
 * Public site address. Netlify exposes the deployment URL as URL, so a
 * production build picks it up automatically. Set PUBLIC_SITE_URL to override,
 * for example https://habit-builder.netlify.app.
 * Canonical links, robots.txt, and the sitemap use this value.
 */
const envUrl =
  import.meta.env.PUBLIC_SITE_URL ??
  (typeof process !== "undefined"
    ? process.env.PUBLIC_SITE_URL ?? process.env.URL
    : undefined);

export const siteUrl = (envUrl ?? "https://foliotap-habitbuilder.netlify.app").replace(
  /\/+$/,
  "",
);

/** Store, support, and privacy contact. */
export const contact = "foliotaplabs@gmail.com";

/** Publisher name on the privacy policy, copyright line, and store console. */
export const developer = "FolioTap Labs";

/** Public app name. The Android package is com.habitbuilder.app. */
export const appName = "HabitBuilder";

export const androidPackage = "com.habitbuilder.app";

export const updatedEn = "10 November 2026";
