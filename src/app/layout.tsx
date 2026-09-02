import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ToolsGrove",
  description:
    "Free online tools for PDF, calculators, finance, text, SEO, developer tasks and more. 1000+ tools with no signup required. Instant access to all utilities.",
  keywords: [
    "free online tools",
    "calculator tools",
    "PDF converter",
    "text utilities",
    "SEO tools",
    "developer tools",
    "finance calculator",
    "health calculator",
    "no signup required",
    "instant online tools",
  ],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "ToolsGrove - 1000+ Free Online Utility Tools",
    description:
      "Free online tools for PDF, calculators, finance, text, SEO, developer tasks and more. No signup required.",
    siteName: "ToolsGrove",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ToolsGrove - 1000+ Free Online Utility Tools",
    description:
      "Free online tools for PDF, calculators, finance, text, SEO, developer tasks and more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <SonnerToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
