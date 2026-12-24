import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { SanityLive } from "@/sanity/lib/live";
// import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.vijaysinghnegi672.workers.dev/"),

  verification: {
    google: "_QR_Jhk2eVeapfQjr3L37LxxsIomXbX20WPLLuiabYo",
  },

  title: {
    default: "Vijay Singh Negi | Frontend Developer & Web Designer",
    template: "%s | Vijay Singh Negi",
  },

  description:
    "Vijay Singh Negi is a Frontend Developer & Creative Web Designer specializing in Next.js, React, TypeScript, and modern responsive web experiences.",

  applicationName: "Vijay Singh Negi",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Vijay Singh Negi | Frontend Developer",
    description:
      "Frontend Developer & Creative Web Designer specializing in modern web experiences.",
    url: "https://portfolio.vijaysinghnegi672.workers.dev",
    siteName: "Vijay Singh Negi Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vijay Singh Negi - Frontend Developer & Creative Web Designer",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Vijay Singh Negi | Frontend Developer",
    description: "Frontend Developer & Creative Web Designer.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* <SmoothScrollProvider>{children}</SmoothScrollProvider> */}
        <SanityLive />
      </body>
    </html>
  );
}
