import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import SmoothScroll from "./_components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Purin Denkawin — machine learning, full-stack engineering and medicine. M.D. candidate at Siriraj Hospital, Mahidol University.";

export const metadata: Metadata = {
  metadataBase: new URL("https://purinkai001.github.io"),
  title: "Purin Denkawin",
  description,
  openGraph: { title: "Purin Denkawin", description, url: "/", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} antialiased`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
