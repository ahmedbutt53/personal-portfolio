import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/providers";
import { education, profile } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

const title = `${profile.name} | ${profile.role}`;
const description =
  "Full-stack web developer building fast, secure & intelligent web experiences with Next.js, React.js, Node.js, Django, Laravel, Firebase, LLM integrations and n8n automation. Based in Rawalpindi, Pakistan.";
const ogImage = `${SITE_URL}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title,
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Ahmad Ali",
    "Full-Stack Web Developer",
    "Next.js developer",
    "React.js developer",
    "Node.js",
    "Django",
    "Laravel",
    "Firebase",
    "Flutter",
    "n8n automation",
    "LLM integration",
    "Rawalpindi",
    "Pakistan",
    "portfolio",
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/`,
    siteName: `${profile.name} Portfolio`,
    title,
    description,
    locale: "en_US",
    images: [{ url: ogImage, width: 1200, height: 630, type: "image/jpeg", alt: `${profile.name}, ${profile.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#060812",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${profile.photo}`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Rawalpindi", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  worksFor: { "@type": "Organization", name: profile.current.company },
  sameAs: [profile.github],
  knowsAbout: ["Next.js", "React.js", "Node.js", "Django", "Flask", "FastAPI", "Laravel", "Firebase", "Flutter", "n8n"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <div className="noise" aria-hidden />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
