import {
  type GenerateNamesApiRequest,
  type GenerateNamesApiResponse,
  type GeneratorResponse,
  type NameIdea,
  type NamingBrief,
} from "@/src/lib/generator/types";
import { formatBriefSummary } from "@/src/lib/generator/utils/text";

function isNameIdea(value: unknown): value is NameIdea {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as NameIdea).name === "string" &&
    typeof (value as NameIdea).reason === "string" &&
    typeof (value as NameIdea).domainVersion === "string" &&
    typeof (value as NameIdea).tagline === "string" &&
    typeof (value as NameIdea).brandDirection === "string" &&
    typeof (value as NameIdea).logoDirection === "string" &&
    Array.isArray((value as NameIdea).suggestedDomains)
  );
}

function isGenerateNamesApiResponse(value: unknown): value is GenerateNamesApiResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    Array.isArray((value as GenerateNamesApiResponse).results) &&
    (value as GenerateNamesApiResponse).results.every((item) => isNameIdea(item))
  );
}

function isApiError(value: unknown): value is { error: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { error?: unknown }).error === "string"
  );
}

export async function generateNames(
  brief: NamingBrief,
): Promise<GeneratorResponse> {
  const payload: GenerateNamesApiRequest = brief;
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const parsed = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    const message = isApiError(parsed)
      ? parsed.error
      : "Unable to generate names right now.";
    throw new Error(message);
  }

  if (!isGenerateNamesApiResponse(parsed)) {
    throw new Error("The generator returned an unexpected response shape.");
  }

  return {
    provider: "openai",
    brief,
    ideas: parsed.results,
    summary: formatBriefSummary(brief),
    generatedAt: new Date().toISOString(),
  };
}
