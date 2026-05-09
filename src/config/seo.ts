/** Production: set `VITE_PUBLIC_SITE_ORIGIN=https://yourdomain.com` (no trailing slash) for canonical URLs, OG image, Twitter cards, and JSON-LD. */
export function getSiteOrigin(): string {
  const v = import.meta.env.VITE_PUBLIC_SITE_ORIGIN;
  return typeof v === "string" && v.length > 0 ? v.replace(/\/$/, "") : "";
}

export function absoluteUrl(path: string): string | undefined {
  const base = getSiteOrigin();
  if (!base) return undefined;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export const SITE_NAME = "Steel Wave";
export const SITE_NAME_ALT = "STEELWAVE";
export const SITE_TAGLINE = "Engineered steel solutions";
export const LOGO_PATH = "/steelwave-logo.png";

export const LOGO_ALT =
  "Steel Wave — engineered steel solutions. Authorized Tekla training and structural steel detailing in Thillai Nagar, Trichy, India.";

export const DEFAULT_DESCRIPTION =
  "Steel Wave (est. 2018): authorized Tekla training, 180+ student placements, and structural steel detailing from input review to fabrication release. Thillai Nagar, Trichy, Tamil Nadu.";

export const KEYWORDS =
  "Steel Wave, STEELWAVE, engineered steel solutions, Tekla training Trichy, Tekla Structures course, structural steel detailing, steel detailing India, fabrication drawings, shop drawings, BIM Trichy, steel training placement, Thillai Nagar";

export const ADDRESS = {
  streetAddress: "No. 302, Gowri Krishna Residence, D-1, 7th Cross East, Thillai Nagar",
  addressLocality: "Trichy",
  addressRegion: "Tamil Nadu",
  postalCode: "620018",
  addressCountry: "IN",
};

export const PHONE = "+918667299312";
export const PHONE_DISPLAY = "+91 86672 99312";
export const EMAIL = "steelwavetrichy@gmail.com";
