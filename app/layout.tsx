import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Viktor Lytvynenko | Senior Full-Stack Developer",
  description:
    "Full-stack developer building web apps with TypeScript, Node.js, NestJS, Vue, React, Next.js, and PostgreSQL. Open-source developer tools.",
  keywords: [
    "Viktor Lytvynenko",
    "Full-Stack Developer",
    "TypeScript",
    "Node.js",
    "NestJS",
    "React",
    "Next.js",
    "Vue",
    "PostgreSQL",
    "Calgary",
    "Canada",
  ],
  authors: [{ name: "Viktor Lytvynenko" }],
  openGraph: {
    title: "Viktor Lytvynenko | Senior Full-Stack Developer",
    description:
      "Full-stack developer building web apps with TypeScript, Node.js, NestJS, Vue, React, Next.js, and PostgreSQL. Open-source developer tools.",
    url: "https://viktorlyt.github.io",
    siteName: "Viktor Lytvynenko",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Viktor Lytvynenko | Senior Full-Stack Developer",
    description:
      "Full-stack developer building web apps with TypeScript, Node.js, NestJS, Vue, React, Next.js, and PostgreSQL.",
    creator: "@viktorlyt1",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
