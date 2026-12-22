import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import SmoothScroll from "@/components/layouts/SmoothScroll";
import CatalogDownload from "@/components/layouts/CatalogDownload";
import StickyContactButtons from "@/components/layouts/StickyContactButtons";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Toilet Cubicle Manufacturers in India | Megha Systems",
  description: "Looking for toilet cubicle manufacturers in India? Megha Systems offers durable, hygienic and customised restroom cubicles for commercial spaces. Get a quote!",
  keywords:["Toilet Cubicle Manufacturer"]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>

      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Footer />
        <CatalogDownload />
        <StickyContactButtons />
      </body>
    </html>
  );
}
