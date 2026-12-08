import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "../home";

export const metadata: Metadata = {
  alternates: { canonical: "/en", languages: { id: "/", en: "/en" } },
  openGraph: {
    title: "Muhamad Rifqi Fadil Itsnain · Computer Engineering",
    description: "Projects in web development, adaptive traffic simulation, and data engineering.",
    url: "/en",
    locale: "en_US",
    type: "website",
  },
};

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function EnglishHome({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== "en") notFound();
  return <Home lang="en" />;
}
