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
  metadataBase: new URL("https://toiletcubicles.co.in"),
  title: "Toilet Cubicle Manufacturers in India | Megha Systems",
  description: "Looking for toilet cubicle manufacturers in India? Megha Systems offers durable, hygienic and customised restroom cubicles for commercial spaces. Get a quote!",
  keywords:["Toilet Cubicle Manufacturer"]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        {/* Search Atlas OTTO */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- vendor tag, must stay as supplied */}
        <script
          nowprocket=""
          nitro-exclude=""
          type="text/javascript"
          id="sa-dynamic-optimization"
          data-uuid="6e88f997-550f-4d0e-aab9-d2a2f103bb46"
          src="https://dashboard.searchatlas.com/scripts/dynamic_optimization.js"
        ></script>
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
