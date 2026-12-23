import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { LocaleProvider } from "@/components/LocaleProvider";
import { SkipLink } from "@/components/SkipLink";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeScript } from "@/components/theme-script";
import { site } from "@/data/site";
import {
  defaultTitle,
  getSiteUrl,
  siteDescriptionEn,
  siteDescriptionEs,
} from "@/lib/site-url";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s — ${site.name}`,
  },
  description: siteDescriptionEs,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "Juan Cruz Mora",
    "Desarrollador Full Stack",
    "Portfolio",
    "Técnico Universitario en Sistemas de Información",
    "Full stack",
    "APIs",
    "FastAPI",
    "Next.js",
    "PostgreSQL",
    "San Juan",
    "Argentina",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "es-AR": "/",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    url: siteUrl,
    title: defaultTitle,
    description: siteDescriptionEs,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteDescriptionEn,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafbff" },
    { media: "(prefers-color-scheme: dark)", color: "#060a1c" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${instrument.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <JsonLd />
      </head>
      <body className="flex min-h-full max-w-full flex-col overflow-x-clip bg-bg font-sans text-text antialiased">
        <ThemeProvider>
          <LocaleProvider>
            <SkipLink />
            {children}
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
