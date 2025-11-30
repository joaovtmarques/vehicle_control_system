import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
// @ts-ignore
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "6º BI Amv - Sistema de Selos",
  description:
    "Sistema de cadastro de militares e veículos - 6º Batalhão de Infantaria Blindado",
  keywords: ["militar", "exército", "selos", "veículos"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${openSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
