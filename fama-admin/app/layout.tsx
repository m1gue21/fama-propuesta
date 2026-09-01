import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { DemoProvider } from "@/lib/demo";
import { AppChrome } from "@/components/chrome-app";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "Fama — Aparta tu noche (demo)",
  description:
    "Demo de las tres piezas: el link, la boleta, y mesas y clientes. Vista admin y comprador.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${outfit.variable} ${fraunces.variable}`}>
      <body className="overflow-x-clip font-sans antialiased">
        <StoreProvider>
          <DemoProvider>
            <AppChrome>{children}</AppChrome>
          </DemoProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
