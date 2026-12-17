import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import { SoundProvider } from "@/components/SoundProvider";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "KidsFun — Play, Discover & Grow! | Interactive Learning for Kids",
  description:
    "A colorful, ad-free interactive learning universe for curious kids aged 3–10. Play Bubble Pop Math, Rainbow Synth, and Wonder Flip Cards with parent-approved safety.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFDF7] text-[#1E1B4B] selection:bg-[#FFD166] selection:text-[#1E1B4B]">
        <SoundProvider>{children}</SoundProvider>
      </body>
    </html>
  );
}
