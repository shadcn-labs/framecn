import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";

import "./globals.css";

const font = Geist({ subsets: ["latin"] });

const title = "framecn is shutting down";
const description =
  "framecn has been sunset. snapcn is now the official video creation library from Shadcn Labs.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description,
  icons: { apple: "/apple-touch-icon.png", icon: "/favicon.svg" },
  metadataBase: new URL("https://www.framecn.dev"),
  openGraph: { description, siteName: "framecn", title, url: "/" },
  title,
  twitter: { card: "summary", site: "@shadcnlabs" },
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#f5f4ef", media: "(prefers-color-scheme: light)" },
    { color: "#171612", media: "(prefers-color-scheme: dark)" },
  ],
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en">
    <body className={font.className}>{children}</body>
  </html>
);

export default RootLayout;
