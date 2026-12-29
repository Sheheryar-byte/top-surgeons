import { CANONICAL_PATH, getSiteUrl } from "../lib/site";

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();
  return [
    {
      url: `${siteUrl}${CANONICAL_PATH}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
