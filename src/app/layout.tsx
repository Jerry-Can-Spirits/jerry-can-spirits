import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import ClientWrapper from "@/components/ClientWrapper";
import { ageGateInlineScript } from "@/lib/age-gate";
import { LazyCartDrawer, LazySocialProofToast } from "@/components/ClientLazy";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import InstallPrompt from "@/components/InstallPrompt";
import { CartProvider } from "@/contexts/CartContext";
import { OrganizationSchema, WebsiteSchema, FounderSchemas } from "@/components/StructuredData";
import FacebookPixel, { PixelPageView } from "@/components/FacebookPixel";
import GoogleTag from "@/components/GoogleTag";
import KlaviyoScript from "@/components/KlaviyoScript";
import MetricoolScript from "@/components/MetricoolScript";
import AhrefsAnalytics from "@/components/AhrefsAnalytics";
import SentryReplayConsent from "@/components/SentryReplayConsent";
import { OG_IMAGE } from "@/lib/og";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "optional",
  preload: true,
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: true,
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  fallback: ['Courier New', 'monospace'],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jerrycanspirits.co.uk'),
  title: {
    // No brand suffix on child pages: Google already shows the site name and
    // domain in the SERP, and appending " | Jerry Can Spirits®" pushed most
    // titles past ~60 chars, causing truncation and Google-rewritten titles.
    // The homepage keeps the brand via `default`.
    template: '%s',
    default: 'Jerry Can Spirits® | Veteran-Owned British Spirits',
  },
  keywords: "veteran-owned rum, British spirits, military heritage rum, premium rum, Royal Corps of Signals, expedition rum, small-batch spirits, craft rum, British rum, sustainable spirits",
  authors: [{ name: "Jerry Can Spirits®" }],
  verification: {
    other: {
      'ahrefs-site-verification': 'a39776b56e887b4fb825fcb799843fbe1cfca30d7d9e618afefd28ee7e614b52',
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Jerry Can Spirits®",
    images: OG_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    images: OG_IMAGE,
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Age gate, decided before first paint: a verified visitor or a listed
            crawler gets data-age-verified on <html>, which hides the gate that
            every page carries (globals.css, AgeGate.tsx). The bot list has one
            source, src/lib/age-gate.ts. */}
        <script dangerouslySetInnerHTML={{ __html: ageGateInlineScript() }} />

        {/* Synchronous JS detection — sets html.js before CSS is applied.
            Scroll reveal animations only hide content when JS is running,
            ensuring crawlers without JS see all content at full opacity. */}
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js')` }}
        />

        {/* Consent before any third-party script. The Consent Mode v2 defaults
            are a plain synchronous tag: every category denied before any tag
            can run. Cookiebot's uc.js is a next/script afterInteractive, which
            loads it from an effect after React's hydration commit. It must not
            run earlier: as a synchronous tag (11 Oct 2026) it inserted
            #CybotCookiebotDialog as the first child of <body> before React
            hydrated; React matched that div against Next's hidden metadata div,
            failed with #418 and regenerated the tree, which on production
            sometimes deleted the banner (on dev, always). Nothing third-party
            runs ahead of it: every tracker waits for Cookiebot consent in its
            own component (blocking mode is manual; auto-blocking rewrote the
            page's inline scripts and broke hydration on every page), and
            Cookiebot fires CookiebotOnAccept on load for a visitor with prior
            consent. Cookiebot updates the defaults on consent; the Google tag
            itself loads only after consent (GoogleTag.tsx). */}
        <script
          id="google-consent-defaults"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("consent","default",{ad_personalization:"denied",ad_storage:"denied",ad_user_data:"denied",analytics_storage:"denied",functionality_storage:"denied",personalization_storage:"denied",security_storage:"granted"});gtag("set","ads_data_redaction",true);gtag("set","url_passthrough",false);`,
          }}
        />
        <Script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="ac4fd2fb-f5c7-435e-a8fb-2fe80936e682"
          data-blockingmode="manual"
          strategy="afterInteractive"
        />

        <link rel="manifest" href="/manifest.json" />
        <meta name="color-scheme" content="light" />
        <meta name="theme-color" content="#f59e0b" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Jerry Can Spirits®" />
        <meta name="facebook-domain-verification" content="2rv5ogxoockin4xfzl2ioxkn4rbpxu" />

        {/* Critical Third-Party Connections - Preconnect for faster loading */}
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.shopify.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://imagedelivery.net" crossOrigin="anonymous" />
        {/* Non-Critical Third-Party Connections - DNS Prefetch only */}
        <link rel="preconnect" href="https://static.klaviyo.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://widget.trustpilot.com" />
        <link rel="dns-prefetch" href="https://cloudflareinsights.com" />

        {/* Klaviyo is now loaded via KlaviyoScript component with consent */}

      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} antialiased min-h-screen bg-jerry-green-900 text-foreground`}
        suppressHydrationWarning
      >
        <ServiceWorkerRegistration />
        <InstallPrompt />
        <OrganizationSchema />
        <WebsiteSchema />
        <FounderSchemas />
        <FacebookPixel />
        <PixelPageView />
        <GoogleTag />
        <KlaviyoScript />
        <MetricoolScript />
        <AhrefsAnalytics />
        <SentryReplayConsent />

        <CartProvider>
          {/* Skip to Content Link - Accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only fixed top-4 left-4 z-9999 px-4 py-2 bg-gold-500 text-jerry-green-900 font-semibold rounded-lg shadow-lg focus:outline-hidden focus:ring-2 focus:ring-gold-300 transition-all duration-200"
          >
            Skip to main content
          </a>

          <ClientWrapper>
          <SiteChrome>{children}</SiteChrome>

          {/* Consent now handled by Cookiebot CMP */}
        </ClientWrapper>

        {/* Cart Drawer */}
        <LazyCartDrawer />

        {/* Social Proof Toast */}
        <LazySocialProofToast />
        </CartProvider>
      </body>
    </html>
  );
}
