'use client';

import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ToastContainer";
import { CartProvider } from "@/components/CartContext";
import ToastContainer from "@/components/ToastContainer";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

// Note: Metadata export is not supported in client components
// Metadata moved to page components

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${nunito.variable} antialiased`}
      >
        <ToastProvider>
          <CartProvider>
            {children}
          </CartProvider>
          <ToastContainer />
        </ToastProvider>
      </body>
    </html>
  );
}
