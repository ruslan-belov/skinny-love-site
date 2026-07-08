import type { Metadata } from "next";
import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/cookie-consent";
import { FloatingSocialLinks } from "@/components/social-links";
import { GrainOverlay } from "@/components/grain-overlay";

const unbounded = Unbounded({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "700", "900"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const title = "Skinny Love — дерзкая одежда для танцев и смелых образов";
const description =
  "Skinny Love — бренд танцевальных комбинезонов, боди, топов и одежды для уверенных образов. Каталог по категориям и оригинальные товары на Wildberries.";

export const metadata: Metadata = {
  metadataBase: new URL("https://skinny-love.ru"),
  title: {
    default: title,
    template: "%s | Skinny Love",
  },
  description,
  keywords: [
    "Skinny Love",
    "танцевальная одежда",
    "комбинезон для танцев",
    "боди",
    "coquette",
    "женская одежда",
    "Wildberries",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://skinny-love.ru",
    siteName: "Skinny Love",
    title,
    description,
    images: [
      {
        url: "/skinny-love-logo.png",
        width: 800,
        height: 800,
        alt: "Skinny Love",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/skinny-love-logo.png"],
  },
};

const brandJsonLd = {
  "@context": "https://schema.org",
  "@type": "Brand",
  name: "Skinny Love",
  url: "https://skinny-love.ru",
  logo: "https://skinny-love.ru/skinny-love-logo.png",
  description,
  sameAs: ["https://www.wildberries.ru/brands/skinny-love"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`dark ${unbounded.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body">
        {children}
        <GrainOverlay />
        <FloatingSocialLinks />
        <CookieConsent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(brandJsonLd) }}
        />
      </body>
    </html>
  );
}
