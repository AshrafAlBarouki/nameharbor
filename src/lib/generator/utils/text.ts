import type { NamingBrief } from "@/src/lib/generator/types";

export function normalizeText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function toTitleCase(value: string) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getLeadWord(value: string) {
  const normalized = normalizeText(value);
  const firstWord = normalized.split(" ")[0] ?? "";
  return toTitleCase(firstWord);
}

export function formatBriefSummary(brief: NamingBrief) {
  const businessLabel = brief.businessType.trim() || "General business";
  const optionalContext = [
    brief.targetAudience !== "General consumers" ? brief.targetAudience : "",
    brief.keywords.length > 0 ? `Keywords: ${brief.keywords.join(", ")}` : "",
    brief.avoidWords.length > 0 ? `Avoid: ${brief.avoidWords.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join(" / ");

  return [
    `${businessLabel} / ${brief.country} / ${brief.language} / ${brief.tone} / ${brief.style}`,
    optionalContext,
  ]
    .filter(Boolean)
    .join(" / ");
}
