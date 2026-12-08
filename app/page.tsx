import type { Metadata } from "next";
import { Home } from "./home";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { id: "/", en: "/en" } },
};

export default function PortfolioPage() {
  return <Home lang="id" />;
}
