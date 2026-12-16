import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/resume";
import "./globals.css";

/**
 * Archivo for anything read as interface chrome, JetBrains Mono for anything
 * read as machine output. The split is the whole typographic idea: one face
 * is the panel, the other is the signal.
 */
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://portfolio-mu-brown-3ez95iwrqd.vercel.app";

const description =
  "Embedded software engineer and team leader in Manila. Firmware for industrial devices, over-the-air updates, inter-processor communication, and the networking underneath.";

export const metadata: Metadata = {
  /* The live origin. Open Graph and Twitter cards resolve their absolute
     URLs against this, so it has to match where the site is served.
     Change it here if a custom domain is added later. */
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "embedded software engineer",
    "embedded Linux",
    "firmware",
    "OTA updates",
    "inter-processor communication",
    "C++",
    "team leader",
    "Manila",
    "Philippines",
  ],
  authors: [{ name: profile.name, url: `https://${profile.linkedin}` }],
  creator: profile.name,
  openGraph: {
    type: "profile",
    title: `${profile.name} — ${profile.role}`,
    description,
    locale: "en_PH",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0d12" },
    { media: "(prefers-color-scheme: light)", color: "#f3f5f8" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Embedded Team Leader",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  url: SITE_URL,
  sameAs: [`https://${profile.linkedin}`, `https://${profile.github}`],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manila",
    addressCountry: "PH",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Mapua University" },
  knowsAbout: [
    "Embedded Linux",
    "Firmware development",
    "Over-the-air updates",
    "TCP/IP networking",
    "C and C++",
  ],
};

/**
 * Stamps a saved theme choice before first paint. Without it the page renders
 * in the OS theme and then snaps to the chosen one, which is worse than any
 * flash of styling. Readers who have made no choice are served by the media
 * query in globals.css and get no stamp at all.
 */
const themeScript = `
try {
  var t = localStorage.getItem('theme');
  if (t === 'light' || t === 'dark') {
    document.documentElement.setAttribute('data-theme', t);
  }
} catch (e) {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /* suppressHydrationWarning: the script below intentionally stamps
       data-theme on <html> before React hydrates, so the server and client
       markup differ on this one element by design. */
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
