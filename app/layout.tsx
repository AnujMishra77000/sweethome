import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AnimalAssistantLoader } from "@/components/ui/animal-assistant-loader";
import { GlobalFloatingStickers } from "@/components/ui/global-floating-stickers";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { schoolName } from "@/data/site-data";

import "./globals.css";

const headingFont = Baloo_2({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["600", "700"]
});

const bodyFont = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: {
    default: `${schoolName} | Premium Preschool`,
    template: `%s | ${schoolName}`
  },
  description:
    "A premium, nature-rich preschool website experience for admissions, programs, gallery, and parent engagement.",
  metadataBase: new URL("https://sweetsecondhome-preschool.demo"),
  openGraph: {
    title: `${schoolName} | Premium Preschool`,
    description: "Playful learning in a safe, nature-rich preschool environment.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-body antialiased`}>
        <div className="relative min-h-screen overflow-x-clip bg-[#f8fdf4] text-slate-700">
          <GlobalFloatingStickers />
          <div className="relative z-10">
            <Navbar />
            <main className="relative pt-[104px]">{children}</main>
            <Footer />
          </div>
          <WhatsAppFloat />
          <AnimalAssistantLoader />
        </div>
      </body>
    </html>
  );
}
