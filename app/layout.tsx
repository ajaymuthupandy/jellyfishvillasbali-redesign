import type { Metadata } from "next";
import { Bodoni_Moda } from "next/font/google";
import "./globals.css";

// Closest open font to the high-contrast didone wordmark in the Jellyfish logo.
const logoFont = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jellyfish Villas | Boutique Plunge Pool Villas in Bingin, Bali",
  description:
    "Six boutique plunge pool villas in Bingin, Bali, steps from Impossibles Beach and home to Banana Lounge pool club.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={logoFont.variable}>
      <body>{children}</body>
    </html>
  );
}
