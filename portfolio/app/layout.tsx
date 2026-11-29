import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/src/components/ThemeProvider";
import { AmbientBackground } from "@/src/components/AmbientBackground";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Software engineer in Edinburgh building secure, auditable web applications for fintech, pensions and healthcare in C#/.NET, TypeScript and React.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dmuir.dev"),
  title: "David Muir | Software Engineer",
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "David Muir",
    title: "David Muir | Software Engineer",
    description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Muir | Software Engineer",
    description,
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AmbientBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
