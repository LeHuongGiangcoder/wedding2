import type { Metadata } from "next";
import { Anton } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-bernoru", // Keeping variable name so we don't have to rewrite all Tailwind classes
  subsets: ["latin", "vietnamese"],
});

const codersCrux = localFont({
  src: "../public/coders_crux.ttf",
  variable: "--font-coders-crux", // We will map this to font-sans and font-courier in globals.css
});

import CustomCursor from "./components/CustomCursor";

export const metadata: Metadata = {
  title: "LOWG x DUONGFYNN | HÔN LỄ ÁP MÁI",
  description: "Wedding Invitation of LowG & Duongfynn",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${codersCrux.variable} ${anton.variable} antialiased font-sans bg-dark text-white`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
