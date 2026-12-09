import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vivàce | Choir for hire",
    template: "%s | Vivàce",
  },
  description:
    "Vivàce is a choir for hire in Sri Lanka. Live choral music for wedding Holy Mass, wedding receptions, corporate events, awards nights, and Christmas carols.",
  keywords: [
    "Vivàce Chorus",
    "Vivace Choir",
    "wedding choir Sri Lanka",
    "church wedding choir Colombo",
    "choir for hire",
    "wedding Holy Mass choir",
    "corporate event choir",
    "Christmas carols choir",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Vivàce Chorus",
    title: "Vivàce | Choir for hire",
    description:
      "Live choral music for wedding Holy Mass, wedding receptions, corporate events, and sacred celebrations.",
    images: [
      {
        url: "/brand/hero-choir.jpg",
        width: 2400,
        height: 1500,
        alt: "Vivàce Chorus ensemble",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivàce | Choir for hire",
    description:
      "Live choral music for wedding Holy Mass, wedding receptions, corporate events, and sacred celebrations.",
    images: ["/brand/hero-choir.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
