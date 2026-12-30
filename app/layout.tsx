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
    images: [
      {
        url: "https://viktorlyt.github.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "Viktor Lytvynenko - Senior Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Viktor Lytvynenko | Senior Full-Stack Developer",
    description:
      "Full-stack developer building web apps with TypeScript, Node.js, NestJS, Vue, React, Next.js, and PostgreSQL.",
    creator: "@viktorlyt1",
    images: ["https://viktorlyt.github.io/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeScript = `
(function() {
  var stored = localStorage.getItem('theme');
  var theme = stored === 'light' || stored === 'dark' ? stored : null;
  if (!theme) {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.classList.add(theme);
})();
`;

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
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
