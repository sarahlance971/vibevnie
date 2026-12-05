import type { Metadata } from "next";

import "./globals.css";

import Wrap from "./components/js/Wrapper";
import { Exo_2, Google_Sans, Inter } from "next/font/google";
import { COMPANYNAME } from "./components/js/config";

const boldFont = Exo_2({
  variable: "--bold",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});
const normalFont = Inter({
  variable: "--normal",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});
const gFont = Google_Sans({
  variable: "--google",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANYNAME} — Elevate Your Event Management`,
    template: `%s | ${COMPANYNAME}`,
  },
  description: `Streamline your planning with ${COMPANYNAME}. Create high-impact digital invitations, track RSVPs in real-time, and scale your events with our management suite.`,

  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${normalFont.variable} ${boldFont.variable} ${gFont.variable}`}
      >
        <Wrap>{children}</Wrap>
      </body>
    </html>
  );
}
