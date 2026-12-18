import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Shot The Box — Wedding Photographer",
    template: "%s | Shot The Box",
  },
  description:
    "Shot The Box — wedding photography & videography by Afiq Sam. Based in Cyberjaya, covering all of Malaysia. 10+ years capturing your special day.",
  keywords: [
    "wedding photographer",
    "Malaysia wedding photography",
    "Cyberjaya photographer",
    "Afiq Sam",
    "Shot The Box",
  ],
  openGraph: {
    title: "Shot The Box — Wedding Photographer",
    description:
      "Wedding photography & videography by Afiq Sam. Based in Cyberjaya, covering all of Malaysia.",
    type: "website",
    locale: "en_MY",
    siteName: "Shot The Box",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
