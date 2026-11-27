import type { Metadata, Viewport } from "next";
import { Providers } from "@/lib/providers/providers";
import { OfflineBanner } from "@/components/admin/offline-banner";
import "./globals.css";

/**
 * Since Next.js 14 the viewport must be exported separately (issue #1986);
 * leaving it inside `metadata` produces build warnings and is ignored in
 * newer releases. `app/manifest.ts` uses the same theme colour.
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

export const metadata: Metadata = {
  title: {
    default: "Berith — Christian courtship with purpose",
    template: "%s | Berith",
  },
  description:
    "A faith-centred Christian matchmaking platform in early development, built for adults seeking marriage with Christ at the centre.",
  keywords: [
    "Christian matchmaking",
    "Christian courtship",
    "faith-centred dating",
    "marriage",
    "Stellar",
  ],
  authors: [{ name: "Berith Team" }],
  creator: "Berith",
  publisher: "Berith",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://Berith.app",
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Berith — Christian courtship with purpose",
    description:
      "A faith-centred Christian matchmaking platform in early development, built for adults seeking marriage with Christ at the centre.",
    siteName: "Berith",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Berith — Christian courtship with purpose",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Berith — Christian courtship with purpose",
    description:
      "A faith-centred Christian matchmaking platform in early development, built for adults seeking marriage with Christ at the centre.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        url: "/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        url: "/favicon-16x16.png",
      },
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50">
        <OfflineBanner />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-gray-900 focus:shadow-lg dark:focus:bg-gray-900 dark:focus:text-white"
        >
          Skip to main content
        </a>
        <div id="main-content" tabIndex={-1}>
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
