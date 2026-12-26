import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vethan Concepts Limited | Connecting Ideas & Possibilities",
  description: "Discover Vethan Concepts Limited: a family of brands connecting people, science, workspaces and opportunity. Based in Lagos, Nigeria.",
  metadataBase: new URL("https://vethanconcepts.com"),
  openGraph: {
    title: "Vethan Concepts Limited | Connecting Ideas & Possibilities",
    description: "Different brands. One shared purpose. Explore the Vethan family of brands.",
    url: "https://vethanconcepts.com",
    siteName: "Vethan Concepts Limited",
    locale: "en_NG",
    type: "website",
    images: [{ url: "/images/vethan-logo.jpeg", width: 1021, height: 491, alt: "Vethan Concepts Limited" }],
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
