import { CANONICAL_PATH, getSiteUrl } from "../lib/site";

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const canonicalUrl =
    CANONICAL_PATH === "/" ? `${siteUrl}/` : `${siteUrl}${CANONICAL_PATH}`;
  const lastModified = new Date();
  return [
    {
      url: canonicalUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
