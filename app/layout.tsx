import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const description =
  "Medical student at Siriraj Hospital, Mahidol University, building production web platforms and ML infrastructure for medicine. Selected work: CRIFFIN, SIMSAT, SIMPIC, HailNight and more.";

export const metadata: Metadata = {
  metadataBase: new URL("https://purinkai001.github.io"),
  title: "Purin Denkawin — Physician-in-training, software engineer",
  description,
  authors: [{ name: "Purin Denkawin" }],
  openGraph: {
    title: "Purin Denkawin — Selected work",
    description,
    url: "/",
    siteName: "Purin Denkawin",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Purin Denkawin — Selected work",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f1ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
