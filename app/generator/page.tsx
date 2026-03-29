import type { Metadata } from "next";
import { NameGenerator } from "@/components/name-generator";
import { brand } from "@/src/lib/brand";

export const metadata: Metadata = {
  title: "Generator | NameHarbor",
  description:
    "Use NameHarbor to generate launch-ready business names, domain paths, taglines, and light brand direction for your next venture.",
};

export default function GeneratorPage() {
  return (
    <main className="flex-1">
      <NameGenerator
        introLabel="Generator"
        introTitle={brand.tagline}
        introDescription="Build a stronger naming brief, guide the AI with keywords and avoid words, and review brand-ready results with domain paths, taglines, and visual direction."
      />
    </main>
  );
}
