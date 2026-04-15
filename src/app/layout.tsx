import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteName, siteTagline, contact } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Sustainable Packaging & Global Paper Trading`,
    template: `%s | ${siteName}`,
  },
  description: siteTagline,
  keywords: [
    "sustainable packaging",
    "paper trading",
    "Chennai",
    "Vietnam",
    "Southeast Asia",
    "duplex board",
    "kraft paper",
    "compostable packaging",
    "Sunmark Global",
  ],
  authors: [{ name: siteName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title: `${siteName} | Sustainable Packaging & Paper Trading`,
    description: siteTagline,
    images: [
      {
        url: "/sunmark.jpeg",
        width: 1200,
        height: 630,
        alt: `${siteName} logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Sustainable Packaging`,
    description: siteTagline,
    images: ["/sunmark.jpeg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
  icons: {
    icon: "/sunmark.jpeg",
    apple: "/sunmark.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    description: siteTagline,
    email: contact.email,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    url: siteUrl,
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-app-wash font-sans text-brand-slate antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
