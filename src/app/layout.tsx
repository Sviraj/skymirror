import type { Metadata } from "next";
import { DM_Sans, Manrope, Playfair_Display } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./site.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const brand = Manrope({ subsets: ["latin"], variable: "--font-brand" });
const serif = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Skymirror Home | A Private Hilltop Villa in Unawatuna",
  description:
    "Your private hilltop escape in Unawatuna, Sri Lanka. Discover 360-degree views, 2 bedrooms, a pet-friendly home, and beaches nearby. Enquire about your stay at Skymirror Home.",
  openGraph: {
    title: "Skymirror Home, Unawatuna",
    description:
      "A little closer to the sky. A private hilltop retreat with sweeping views of Galle.",
    type: "website",
    locale: "en_LK",
    images: [{ url: "/images/villa-4.jpg", alt: "Skymirror Home, Unawatuna" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${brand.variable} ${serif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
