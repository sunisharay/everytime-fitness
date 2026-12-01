
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import LoadingIntro from "./loading-intro";
import NavigationFix from "./navigation-fix";

export const metadata: Metadata = {
  metadataBase: new URL("https://everytime-fitness.vercel.app"),

  title: {
    default: "EVERYTIME FITNESS | Stronger • Fitter • Everytime",
    template: "%s | EVERYTIME FITNESS",
  },

  description:
    "Discover EVERYTIME FITNESS. Explore strength training, personal training, fitness programs and membership options.",

  applicationName: "EVERYTIME FITNESS",

  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },

  openGraph: {
    title: "EVERYTIME FITNESS",
    description: "STRONGER • FITTER • EVERYTIME",
    url: "https://everytime-fitness.vercel.app",
    siteName: "EVERYTIME FITNESS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NavigationFix />
        {children}
        <LoadingIntro />
      </body>
    </html>
  );
}
