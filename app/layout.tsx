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

export const metadata: Metadata = {
  title: "Developer Portfolio",
  description: "A personal portfolio showcasing software projects and experience.",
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
