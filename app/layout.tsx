// app/layout.tsx
import "./globals.css";
import type { ReactNode } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Kali Metrologia LTDA",
  description: "Kali metrologia",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className="antialiased bg-background text-foreground
        min-h-screen flex flex-col scroll-smooth"
      >
        <Navbar />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
