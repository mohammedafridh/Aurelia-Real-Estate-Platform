import type { Metadata } from "next";
import AskAiWorkspace from "@/components/ask-ai/AskAiWorkspace";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ask AI — AURELIA Intelligence",
  description:
    "Interactive UAE real estate intelligence assistant covering freehold ownership, DLD procedures, transaction costs, and investment guidance.",
};

export default async function AskAiPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <Navbar />
      <AskAiWorkspace initialQuery={params.q} />;
      <Footer />
    </>
  )
}
