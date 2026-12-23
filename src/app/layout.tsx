import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, Space_Mono } from "next/font/google";
import "./globals.css";
import "./studio.css";
import "./motion.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F4EE",
};

export const metadata: Metadata = {
  title: "Zyreon — Brand Marketing & Growth Agency",
  description:
    "Zyreon is a brand marketing and growth agency founded by Parmeshar — connecting message, audience, and purpose to transform lives and build lasting trust.",
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Zyreon",
    title: "Zyreon — Brand Marketing & Growth Agency",
    description:
      "Strategy meets creativity. Brand positioning, audience growth, and conversion systems designed to transform lives and build lasting trust.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-grow">
            {children}
          </main>
          <Footer />
        </ClerkProvider>
      </body>
    </html>
  );
}
