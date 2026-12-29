import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";
const display = Unbounded({ subsets: ["latin"], variable: "--display" });
const body = Manrope({ subsets: ["latin"], variable: "--body" });
const title = "Top 10 Eye Surgeons in Pakistan | Best Eye Consultants-Eye Care";
const description = "Best PMDC-registered consultant ophthalmologists in Islamabad, Lahore, Karachi, Rawalpindi, and Peshawar for LASIK, cataract, retina, eyelid care.";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`);
export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title,
  description,
  verification: {
    google: "iclOTOoq_YMB_yA_ucQweV0v24PhmJ3daBRwiTOLPA8",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: "/best-eye-surgeons-in-pakistan" },
  openGraph: { title, description, url: "/best-eye-surgeons-in-pakistan", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
