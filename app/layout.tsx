import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const description =
  "Marcelo Torres. Bienes raíces industriales, performance marketing y software con IA. San Pedro Garza García.";

export const metadata: Metadata = {
  metadataBase: new URL("https://marcelo.ooo"),
  title: {
    default: "Marcelo Torres",
    template: "%s · Marcelo Torres",
  },
  description,
  applicationName: "marcelo.ooo",
  authors: [{ name: "Marcelo Torres", url: "https://marcelo.ooo" }],
  creator: "Marcelo Torres",
  keywords: [
    "Marcelo Torres",
    "Grupo Turme",
    "Handle",
    "Nevometrics",
    "San Pedro Garza García",
    "Monterrey",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://marcelo.ooo",
    siteName: "marcelo.ooo",
    title: "Marcelo Torres",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcelo Torres",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#10120f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${sans.variable} ${mono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-paper">{children}</body>
    </html>
  );
}
