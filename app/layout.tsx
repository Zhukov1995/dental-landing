import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const siteUrl = "https://dental-studio.vercel.app";
const siteTitle = "Дентал Студио — стоматология в центре города";
const siteDescription =
  "Лечение, имплантация, гигиена и отбеливание зубов без боли. Современное оборудование, гарантия на работу, рассрочка. Запишитесь на приём онлайн.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "стоматология",
    "лечение зубов",
    "имплантация",
    "отбеливание зубов",
    "гигиена полости рта",
    "детская стоматология",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Дентал Студио",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-body">
        {children}
      </body>
    </html>
  );
}
