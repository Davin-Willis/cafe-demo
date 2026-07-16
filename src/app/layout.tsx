import type { Metadata } from "next";
import { Karla, Young_Serif } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young",
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
});

export const metadata: Metadata = {
  title: "Wren & Kettle Coffee · Louisville Café (Demo)",
  description:
    "Small-batch roasts and slow mornings in Louisville, KY. Espresso, pour-overs, and pastries from the oven. Fictional demo site by Davin Willis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${karla.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
