import type { Metadata } from "next";
import { Cinzel, Lato } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-primary",
  weight: ["400", "500", "600"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-secondary",
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  title: {
    default: "SÈVE Collection",
    template: "%s | SÈVE",
  },
  description:
    "A study in reduction. Essential objects for the modern wardrobe — form, material, and longevity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${lato.variable} scroll-smooth`}>
      <body className="font-secondary text-brand-primary bg-neutral-background antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
