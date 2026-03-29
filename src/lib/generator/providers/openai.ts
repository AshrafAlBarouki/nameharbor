import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import type { GeneratorProvider } from "@/src/lib/generator/providers/provider";
import {
  getSuggestedDomains,
  sanitizeDomainLabel,
} from "@/src/lib/generator/utils/domain";
import { formatBriefSummary } from "@/src/lib/generator/utils/text";
import type {
  GeneratorResponse,
  NameIdea,
  NamingBrief,
} from "@/src/lib/generator/types";

const NAME_IDEA_COUNT = 6;
const OPENAI_MODEL = "gpt-5.4-nano";

const providerSchema = z.object({
  results: z.array(
    z.object({
      name: z.string().min(1),
      reason: z.string().min(1),
      domainVersion: z.string().min(1),
      tagline: z.string().min(1),
      brandDirection: z.string().min(1),
      logoDirection: z.string().min(1),
    }),
  ).length(NAME_IDEA_COUNT),
});

const providerTextFormat = zodTextFormat(providerSchema, "nameharbor_provider_generation");

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  return new OpenAI({ apiKey });
}

function buildInstructions() {
  return [
    "You create launch-ready business names for NameHarbor.",
    "Return exactly six concise names.",
    "Keep all supporting fields short and commercially useful.",
  ].join(" ");
}

function buildPrompt(brief: NamingBrief) {
  return JSON.stringify({ brief }, null, 2);
}

function toIdea(
  item: z.infer<typeof providerSchema>["results"][number],
  brief: NamingBrief,
): NameIdea {
  const domainVersion = sanitizeDomainLabel(item.domainVersion || item.name);

  return {
    name: item.name.trim(),
    reason: item.reason.trim(),
    domainVersion,
    suggestedDomains: getSuggestedDomains(domainVersion, brief.country),
    tagline: item.tagline.trim(),
    brandDirection: item.brandDirection.trim(),
    logoDirection: item.logoDirection.trim(),
  };
}

async function generateWithOpenAi(brief: NamingBrief): Promise<GeneratorResponse> {
  const client = getClient();
  const response = await client.responses.parse({
    model: OPENAI_MODEL,
    instructions: buildInstructions(),
    input: buildPrompt(brief),
    max_output_tokens: 1100,
    text: {
      format: providerTextFormat,
      verbosity: "low",
    },
  });

  if (!response.output_parsed) {
    throw new Error("OpenAI returned no structured naming payload.");
  }

  return {
    provider: "openai",
    brief,
    ideas: response.output_parsed.results.map((item) => toIdea(item, brief)),
    summary: formatBriefSummary(brief),
    generatedAt: new Date().toISOString(),
  };
}

export const openAiGeneratorProvider: GeneratorProvider = {
  id: "openai",
  generate: generateWithOpenAi,
};
