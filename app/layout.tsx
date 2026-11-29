import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AnimationProvider } from "@/components/shared/animation-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "Abdul E. Mantawil | Full-Stack Developer";
const siteDescription =
  "Explore the portfolio of Abdul E. Mantawil, a computer science graduate and full-stack developer sharing projects, skills, and experience.";
const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: publicSiteUrl ? new URL(publicSiteUrl) : undefined,
  title: siteTitle,
  description: siteDescription,
  applicationName: "Abdul E. Mantawil Portfolio",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "Abdul E. Mantawil",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <noscript>
          <style>
            {`[data-motion-logo] { opacity: 1 !important; transform: none !important; }`}
          </style>
        </noscript>
        <ThemeProvider>
          <TooltipProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-3 focus:text-foreground focus:ring-3 focus:ring-ring/50"
            >
              Skip to main content
            </a>
            <AnimationProvider>
              <Navbar />
              {children}
              <Footer />
            </AnimationProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
