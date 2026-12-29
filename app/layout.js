import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";
import {
  CANONICAL_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  getSiteUrl,
} from "../lib/site";

const display = Unbounded({ subsets: ["latin"], variable: "--display" });
const body = Manrope({ subsets: ["latin"], variable: "--body" });

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "best eye surgeons in Pakistan",
    "top eye surgeons in Pakistan",
    "ophthalmologists Pakistan",
    "eye specialists Islamabad",
    "eye surgeons Rawalpindi",
    "eye surgeons Lahore",
    "eye surgeons Karachi",
    "eye surgeons Peshawar",
    "LASIK Pakistan",
    "cataract surgery Pakistan",
    "PMDC registered eye doctors",
  ],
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
  alternates: { canonical: CANONICAL_PATH },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: CANONICAL_PATH,
    siteName: SITE_NAME,
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
