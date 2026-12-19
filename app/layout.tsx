import type { Metadata } from "next";
import {
  DM_Serif_Display,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://huzaifa-bashir.vercel.app";
const socialProfiles = [
  "https://www.linkedin.com/in/huzaifabashir03/",
  "https://github.com/huzaifabashir03",
  "https://www.upwork.com/freelancers/~01c623629605bb44cc",
  "https://linktr.ee/huzaifabashir03",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Huzaifa Bashir",
      alternateName: [
        "huzaifabashir03",
        "Huzaifa Bashir Full Stack Engineer",
      ],
      jobTitle: "Full Stack Engineer & AI Developer",
      url: `${siteUrl}/`,
      image: new URL("/huzaifa-bashir-full-stack-engineer.png", siteUrl).toString(),
      email: "huzaifabashir444@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Phalia",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      worksFor: {
        "@type": "Organization",
        name: "Huzaifa Bashir Web & AI Stack",
      },
      sameAs: [
        "https://github.com/huzaifabashir03",
        "https://www.linkedin.com/in/huzaifabashir03/",
        "https://linktr.ee/huzaifabashir03",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "AI Development",
        "PostgreSQL",
        "PHP",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#professional-service`,
      name: "Huzaifa Bashir Web & AI Stack",
      url: siteUrl,
      founder: {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Huzaifa Bashir",
      },
      areaServed: [
        "Phalia",
        "Gujrat",
        "Mandi Bahauddin",
        "Pakistan",
        "Worldwide",
      ],
      sameAs: socialProfiles,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Huzaifa Bashir",
      alternateName: ["Huzaifa Bashir Portfolio", "@huzaifabashir03"],
      description:
        "Portfolio of Huzaifa Bashir (@huzaifabashir03), Full Stack Engineer and AI Developer in Phalia, Pakistan.",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Huzaifa Bashir (@huzaifabashir03) — Full Stack Engineer & AI Developer",
      description:
        "The professional portfolio of Huzaifa Bashir, Full Stack Engineer and AI Developer.",
      inLanguage: "en",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Huzaifa Bashir (@huzaifabashir03) — Full Stack Engineer & AI Developer",
    template: "%s | Huzaifa Bashir",
  },
  applicationName: "Huzaifa Bashir",
  description:
    "Huzaifa Bashir (@huzaifabashir03) is a Full Stack Engineer and AI Developer in Phalia, Pakistan. Discover Huzaifa Bashir Web & AI Stack, projects, and engineering services.",
  keywords: [
    "Huzaifa Bashir",
    "huzaifabashir03",
    "Huzaifa Bashir Web & AI Stack",
    "AI Developer",
    "Huzaifa Bashir Full Stack Engineer",
    "Huzaifa Bashir Full Stack Developer",
    "Full Stack Engineer Pakistan",
    "Full Stack Developer Pakistan",
    "Full Stack Web Developer",
    "Web Application Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "NestJS Developer",
    "TypeScript Developer",
    "PostgreSQL Developer",
    "Python Developer",
    "PHP Developer",
    "Python and PHP Full Stack Developer",
    "Frontend and Backend Developer",
  ],
  authors: [{ name: "Huzaifa Bashir", url: siteUrl }],
  creator: "Huzaifa Bashir",
  publisher: "Huzaifa Bashir",
  category: "Technology",
  icons: {
    icon: "/huzaifa-bashir-full-stack-engineer.png",
    apple: "/huzaifa-bashir-full-stack-engineer.png",
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    title:
      "Huzaifa Bashir (@huzaifabashir03) — Full Stack Engineer & AI Developer",
    description:
      "Huzaifa Bashir (@huzaifabashir03), Full Stack Engineer and AI Developer in Phalia, Pakistan. Explore Huzaifa Bashir Web & AI Stack.",
    images: [
      {
        url: "/huzaifa-bashir-full-stack-engineer.png",
        alt: "Huzaifa Bashir, Full Stack Engineer",
      },
    ],
    siteName: "Huzaifa Bashir",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Huzaifa Bashir (@huzaifabashir03) — Full Stack Engineer & AI Developer",
    description:
      "Huzaifa Bashir (@huzaifabashir03), Full Stack Engineer and AI Developer in Phalia, Pakistan. Explore Huzaifa Bashir Web & AI Stack.",
    images: ["/huzaifa-bashir-full-stack-engineer.png"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${dmSerif.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <div className="relative min-h-screen overflow-x-clip">
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
