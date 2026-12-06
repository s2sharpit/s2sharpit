import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// `cover`: lets the page reach under the iPhone home indicator, so the bottom tab bar can sit
// just above it using the safe-area inset.
export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL("https://s2sharpit.dev"),
  title: {
    default: "Tushar Saini",
    template: "%s | Tushar Saini",
  },
  description:
    "Software Engineer building AI-augmented, full-stack systems — Angular, Spring Boot, Next.js, FastAPI.",
  keywords: [
    "s2sharpit",
    "Tushar",
    "Saini",
    "portfolio",
    "bharat",
    "angular",
    "spring-boot",
    "fastapi",
    "ai-engineer",
    "full-stack",
  ],
  openGraph: {
    title: "Tushar Saini",
    description:
      "Software Engineer building AI-augmented, full-stack systems — Angular, Spring Boot, Next.js, FastAPI.",
    url: "https://s2sharpit.dev",
    siteName: "Tushar Saini",
    images: [
      {
        url: "https://s2sharpit.dev/s2sharpit.png",
        width: 1080,
        height: 1080,
      },
    ],
    locale: "en-IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Tushar Saini",
    card: "summary_large_image",
    description:
      "Software Engineer building AI-augmented, full-stack systems — Angular, Spring Boot, Next.js, FastAPI.",
  },
  icons: {
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans bg-background text-foreground antialiased`}
      >
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
