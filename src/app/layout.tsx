import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import Footer from "@/Components/Footer";
import NavBar from "@/Components/NavBar";
import ScrollToTop from "@/Components/ScrollToTop";
import { Analytics } from "@vercel/analytics/next";
import {
  SITE_DESCRIPTION,
  SITE_LIVE_URL,
  SITE_NAME,
  SITE_TITLE,
} from "@/constants";

// Body text, descriptions, buttons, and navigation (--font-sans)
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

// Geometric headings and section/card titles (--font-display)
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

// Monospace kickers, tech tags, role prompt, and MDX code blocks (--font-mono)
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#030305",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_LIVE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Divyansh Soni",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_LIVE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Divyansh Soni",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Web Developer Portfolio",
    // Location-based
    "Web Developer in Udaipur",
    "Software Developer in Udaipur",
    "Full-Stack Developer in Udaipur",
    "Freelance Developer Udaipur",
    "Web Developer in Rajasthan",
  ],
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
  // NOTE: no `alternates.canonical` here. Metadata objects are inherited by child
  // routes, so a canonical set in the root layout would make every page claim to
  // be the homepage. Each page sets its own canonical instead.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_LIVE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/og-1200x630.png",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/images/og-1200x630.png", alt: SITE_TITLE }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Prevents hydration mismatch warnings on <html> if browser extensions inject attributes before React hydrates (only applies 1 level deep so its safe to do).
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background text-foreground relative antialiased">
        <NavBar />
        <main className="relative z-10">{children}</main>
        <Footer />
        {/* Utility Floating Botttom Right Button */}
        <ScrollToTop />
        {/* Vercel Web Analytics: tracks privacy-friendly page views and visitor metrics */}
        <Analytics />
      </body>
    </html>
  );
}
