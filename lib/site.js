export const CANONICAL_PATH = "/best-eye-surgeons-in-pakistan";

export const SITE_NAME = "Eye Surgeons Pakistan";

export const SITE_TITLE =
  "Top 10 Eye Surgeons in Pakistan | Best Eye Consultants-Eye Care";

export const SITE_DESCRIPTION =
  "Best PMDC-registered consultant ophthalmologists in Islamabad, Lahore, Karachi, Rawalpindi, and Peshawar for LASIK, cataract, retina, eyelid care.";

export function getSiteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    "https://besteyesurgeonpakistan.com";
  return url.replace(/\/$/, "");
}

export function getDoctorSlug(name, index, doctors) {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const priorCount = doctors
    .slice(0, index)
    .filter((doc) => doc.name === name).length;
  return priorCount > 0 ? `${base}-${priorCount + 1}` : base;
}
