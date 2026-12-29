import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";
const display = Unbounded({ subsets: ["latin"], variable: "--display" });
const body = Manrope({ subsets: ["latin"], variable: "--body" });
const title = "Top 10 Eye Surgeons in Pakistan | Best Eye Consultants-Eye Care";
const description = "Best PMDC-registered consultant ophthalmologists in Islamabad, Lahore, Karachi, Rawalpindi, and Peshawar for LASIK, cataract, retina, eyelid care.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/best-eye-surgeons-in-pakistan" },
  openGraph: { title, description, url: "/best-eye-surgeons-in-pakistan", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
