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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://huzaifa-bashir.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Huzaifa Bashir",
      jobTitle: "Full Stack Engineer",
      url: siteUrl,
      image: new URL("/huzaifa-bashir-full-stack-engineer.png", siteUrl).toString(),
      email: "mailto:huzaifabashir444@gmail.com",
      worksFor: {
        "@type": "Organization",
        name: "Macro Solution Tools LTD",
      },
      sameAs: [
        "https://www.linkedin.com/in/huzaifabashir03/",
        "https://github.com/huzaifabashir03",
        "https://www.upwork.com/freelancers/~01c623629605bb44cc",
        "https://linktr.ee/huzaifabashir03",
      ],
      knowsAbout: [
        "Full-stack development",
        "Web application development",
        "Frontend development",
        "Backend development",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "NestJS",
        "PostgreSQL",
        "Python",
        "PHP",
        "Large language models (LLMs)",
        "Retrieval-augmented generation (RAG)",
        "Web performance optimization",
        "REST APIs",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Huzaifa Bashir | Full Stack Engineer",
      alternateName: "Huzaifa Bashir Portfolio",
      description:
        "Portfolio of Huzaifa Bashir, a full stack engineer building reliable web applications and APIs from system design through deployment.",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Huzaifa Bashir — Full Stack Engineer",
      description:
        "The professional portfolio of Huzaifa Bashir, full stack engineer and web application developer.",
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
    default: "Huzaifa Bashir | Full Stack Engineer",
    template: "%s | Huzaifa Bashir",
  },
  description:
    "Huzaifa Bashir is a full stack engineer building reliable web applications and APIs, from system design and data modeling to production delivery.",
  keywords: [
    "Huzaifa Bashir",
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
    url: siteUrl,
    title: "Huzaifa Bashir | Full Stack Engineer",
    description:
      "Huzaifa Bashir builds reliable applications and APIs with a systems-minded approach to architecture, data modeling, maintainability, and production delivery.",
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
    title: "Huzaifa Bashir | Full Stack Engineer",
    description:
      "Huzaifa Bashir builds reliable applications and APIs, with a focus on architecture, data modeling, maintainability, and dependable delivery.",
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
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <div className="relative min-h-screen overflow-x-clip">
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
