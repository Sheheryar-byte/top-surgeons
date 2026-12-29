function getSiteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    "https://example.com";
  return url.replace(/\/$/, "");
}

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();
  return [
    {
      url: `${siteUrl}/best-eye-surgeons-in-pakistan`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
