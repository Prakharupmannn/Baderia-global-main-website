export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://baderia-global-main-website.vercel.app")
).replace(/\/+$/, "");

export const SITE_NAME = "Baderia Global Engineering College";
export const INSTITUTION_NAME =
  "Baderia Global Institute of Engineering and Management";
export const SHORT_BRAND = "BGIEM";
export const DEFAULT_OG_IMAGE = "/images/about/building(1).webp";

/**
 * Generates standardized Next.js Metadata for public pages with unique title,
 * 135-160 char description, canonical URL, Open Graph, and Twitter Card tags.
 */
export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = DEFAULT_OG_IMAGE,
  type = "website",
  absoluteTitle = false,
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SHORT_BRAND}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: normalizedPath,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} — ${INSTITUTION_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
