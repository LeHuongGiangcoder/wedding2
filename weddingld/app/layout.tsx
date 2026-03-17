import type { Metadata } from "next";
import { Inter, Anton, Roboto_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const anton = Anton({
  weight: "400",
  variable: "--font-bernoru", // Keeping variable name so we don't have to rewrite all Tailwind classes
  subsets: ["latin", "vietnamese"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-courier",
  subsets: ["latin", "vietnamese"],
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
        className={`${inter.variable} ${anton.variable} ${robotoMono.variable} antialiased font-sans bg-dark text-white`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
