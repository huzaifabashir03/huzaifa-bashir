import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://huzaifa-bashir.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Huzaifa Bashir | Next.js, NestJS, and PostgreSQL Engineer",
    template: "%s | Huzaifa Bashir",
  },
  description:
    "Huzaifa Bashir is a Next.js, NestJS, and PostgreSQL Engineer building fast, reliable products with TypeScript.",
  keywords: [
    "Next.js, NestJS, and PostgreSQL Engineer",
    "Next.js Engineer",
    "NestJS Developer",
    "PostgreSQL Engineer",
    "TypeScript Developer",
    "MERN Stack Developer",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Huzaifa Bashir - Next.js, NestJS, and PostgreSQL Engineer",
      },
    ],
    title: "Huzaifa Bashir | Next.js, NestJS, and PostgreSQL Engineer",
    description:
      "Building fast, reliable products with Next.js, NestJS, PostgreSQL, and TypeScript.",
    siteName: "Huzaifa Bashir",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Huzaifa Bashir | Next.js, NestJS, and PostgreSQL Engineer",
    description:
      "Building fast, reliable products with Next.js, NestJS, PostgreSQL, and TypeScript.",
    images: ["/og"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable}`}>
      <body>
        <div className="relative min-h-screen overflow-x-clip bg-zinc-950">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-0 bg-[linear-gradient(to_right,rgba(63,63,70,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(63,63,70,0.14)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
          />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
