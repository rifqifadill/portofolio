import type { Metadata } from "next";
import { Cormorant_Garamond, Figtree, Urbanist } from "next/font/google";
import { Intro } from "./intro";
import "./globals.css";

const display = Urbanist({ subsets: ["latin"], variable: "--font-display" });
const text = Figtree({ subsets: ["latin"], variable: "--font-text" });
const accent = Cormorant_Garamond({ subsets: ["latin"], style: "italic", weight: "500", variable: "--font-accent" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-beta-two-39.vercel.app"),
  title: "Muhamad Rifqi Fadil Itsnain - Computer Engineering & Software Systems",
  description: "Personal engineering portfolio of Muhamad Rifqi Fadil Itsnain, Computer Engineering undergraduate at Universitas Indonesia. Specializing in Software Engineering, Data Pipelines, and Systems Architecture.",
  keywords: [
    "Muhamad Rifqi Fadil Itsnain",
    "Teknik Komputer UI",
    "Universitas Indonesia",
    "Software Engineer",
    "Computer Engineering",
    "Data Engineering",
    "Systems Architecture",
    "HealthAuth",
    "KATUP Simulation"
  ],
  authors: [{ name: "Muhamad Rifqi Fadil Itsnain" }],
  icons: { icon: { url: "/logo.svg", type: "image/svg+xml", sizes: "any" } },
  openGraph: {
    title: "Muhamad Rifqi Fadil Itsnain - Computer Engineering Portfolio",
    description: "Engineering scalable software systems, data pipelines, and network architecture. Universitas Indonesia.",
    url: "https://portofolio-beta-two-39.vercel.app",
    siteName: "Muhamad Rifqi Fadil Itsnain Portfolio",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${display.variable} ${text.variable} ${accent.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased">
        <Intro />
        {children}
      </body>
    </html>
  );
}
