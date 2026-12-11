import type { Metadata } from "next";
import { Barlow_Condensed, Caveat, Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { CookieConsent } from "@/components/cookie-consent";

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const scriptFont = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const normalizedSiteUrl = siteUrl?.replace(/\/+$/, "");

const organizationStructuredData = normalizedSiteUrl
  ? {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${normalizedSiteUrl}/#organization`,
          name: "Practice Care Source",
          url: normalizedSiteUrl,
          logo: `${normalizedSiteUrl}/logo.png`,
          email: "info@practicecaresource.com",
        },
        {
          "@type": "WebSite",
          "@id": `${normalizedSiteUrl}/#website`,
          url: normalizedSiteUrl,
          name: "Practice Care Source",
          publisher: { "@id": `${normalizedSiteUrl}/#organization` },
        },
      ],
    }
  : null;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "CareSource | The source of care for your practice",
    template: "%s | CareSource",
  },
  description:
    "Medical billing and practice support for US healthcare providers, including credentialing, AR recovery, denial management, virtual assistant services, and website development.",
  applicationName: "CareSource",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CareSource",
    title: "CareSource | The source of care for your practice",
    description:
      "Medical billing and practice support for US healthcare providers, all under one roof.",
  },
  twitter: {
    card: "summary",
    title: "CareSource | The source of care for your practice",
    description:
      "Medical billing and practice support for US healthcare providers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={[displayFont.variable, bodyFont.variable, scriptFont.variable].join(" ")}>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-brand-background px-4 py-3 text-brand-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {organizationStructuredData ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationStructuredData).replace(/</g, "\\u003c"),
            }}
          />
        ) : null}
        <Navbar />
        {children}
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
