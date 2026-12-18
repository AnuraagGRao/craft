import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://craft.anuraaggrao.com"),
  title: "Craft Studio | Anuraag G Rao",
  description: "Software projects, browser-based tools, interactive graphics, and character models by Anuraag G Rao.",
  keywords: ["Anuraag G Rao", "Craft Studio", "Systems Architect", "Edge Computing", "Cloudflare Workers", "Web Crypto", "Creative Technologist", "Bangalore"],
  authors: [{ name: "Anuraag G Rao", url: "https://anuraaggrao.com" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Craft Studio | Anuraag G Rao",
    description: "Explore software, browser-based tools, audio experiments, games, and interactive 3D characters.",
    url: "https://craft.anuraaggrao.com",
    siteName: "Craft Studio · Anuraag G Rao",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 675,
        alt: "Craft Studio by Anuraag G Rao",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Craft Studio | Anuraag G Rao",
    description: "Explore software, browser-based tools, audio experiments, games, and interactive 3D characters.",
    images: ["/og-image.jpg"],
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
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
