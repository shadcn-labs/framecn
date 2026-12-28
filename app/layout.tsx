import type { Metadata, Viewport } from "next";

import "goeist/sans.css";
import "goeist/mono.css";
import "goeist/serif.css";
import "./globals.css";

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
    { color: "#1c1a12", media: "(prefers-color-scheme: dark)" },
  ],
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en">
    <body>{children}</body>
  </html>
);

export default RootLayout;
