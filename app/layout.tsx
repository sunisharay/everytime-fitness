import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import LoadingIntro from "./loading-intro";

export const metadata: Metadata = {
  title: {
    default: "EVERYTIME FITNESS | Stronger • Fitter • Everytime",
    template: "%s | EVERYTIME FITNESS",
  },
  description:
    "EVERYTIME FITNESS — strength, discipline and performance. Explore training programs, membership options and fitness tools.",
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
        {children}
        <LoadingIntro />
      </body>
    </html>
  );
}
