import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mahadeshwara Swamy • Cinematic Devotional Sunrise",
  description:
    "An ultra-realistic cinematic devotional illustration of Sri Male Mahadeshwara Swamy seated on a tiger in the misty MM Hills at sunrise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="body-text bg-[#070d11] text-[#fef9ed] antialiased">
        {children}
      </body>
    </html>
  );
}
