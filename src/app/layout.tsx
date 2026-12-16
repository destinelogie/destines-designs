
import type { Metadata } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL("https://destines-designs.vercel.app"),

  verification: {
      google: "8jbYWy6L6HVYuPGNAAUhMxxuxEXRSuF_0Gh3c1PBJyk",
  },

  title: {
    default: "Destine's Designs | Brand Identity & Web Design",
    template: "%s | Destine's Designs",
  },

  description:
    "Destine's Designs creates distinctive brand identities and custom-coded websites for businesses and growing ideas.",

  applicationName: "Destine's Designs",

  keywords: [
    "Destine's Designs",
    "Brand Identity Design",
    "Graphic Design",
    "Web Design",
    "Web Development",
    "Custom Websites",
    "Trinidad and Tobago Designer",
  ],

  openGraph: {
    title: "Destine's Designs | Brand Identity & Web Design",
    description:
      "Thoughtfully designed. Intentionally made. Explore brand identities, graphic design and custom website experiences by Destine's Designs.",
    url: "https://destines-designs.vercel.app",
    siteName: "Destine's Designs",
    locale: "en_TT",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Destine's Designs - Creative Design. Thoughtful Digital Experiences.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Destine's Designs | Brand Identity & Web Design",
    description:
      "Distinctive brand identities and custom-coded websites for growing ideas.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  themeColor: "#3C358F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        </body>
        <GoogleAnalytics gaId="G-EVD6NYZ6Z0" />
    </html>
  );
}
