import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { getSiteUrl } from "@/lib/env";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Spendly — Personal expense manager",
    template: "%s · Spendly",
  },
  description: siteConfig.description,
  applicationName: "Spendly",
  keywords: [
    "Spendly",
    "expense manager",
    "expense tracker",
    "budget app",
    "personal finance",
    "savings goals",
    "budget transfer",
  ],
  openGraph: {
    type: "website",
    siteName: "Spendly",
    title: "Spendly — Personal expense manager",
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spendly — Personal expense manager",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#3157EA",
  colorScheme: "light dark",
};

const themeScript = `(function(){try{if(localStorage.getItem('spendly-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
