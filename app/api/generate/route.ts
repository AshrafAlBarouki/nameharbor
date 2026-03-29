import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  countries,
  languages,
  styles,
  targetAudiences,
  tones,
  type GenerateNamesApiRequest,
  type GenerateNamesApiResponse,
  type NameIdea,
} from "@/src/lib/generator";
import {
  getSuggestedDomains,
  sanitizeDomainLabel,
} from "@/src/lib/generator/utils/domain";

const OPENAI_MODEL = "gpt-5.4-nano";
const NAME_IDEA_COUNT = 6;
const MIN_RESULTS_TO_RETURN = 3;
const PROVIDER_TIMEOUT_MS = 20000;
const MAX_BUSINESS_TYPE_LENGTH = 80;
const MAX_DESCRIPTION_LENGTH = 180;
const MAX_LIST_LENGTH = 3;
const MAX_LIST_ITEM_LENGTH = 24;

const requestPayloadSchema = z.object({
  businessType: z.string(),
  country: z.enum(countries).optional(),
  language: z.enum(languages).optional(),
  tone: z.enum(tones).optional(),
  style: z.enum(styles).optional(),
  businessDescription: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  avoidWords: z.array(z.string()).optional(),
  targetAudience: z.enum(targetAudiences).optional(),
});

const parsedNameIdeaSchema = z.object({
  name: z.string().min(1),
  reason: z.string().min(1),
  domainVersion: z.string().min(1),
  tagline: z.string().min(1),
  brandDirection: z.string().min(1),
  logoDirection: z.string().min(1),
});

const parsedGenerateResponseSchema = z.object({
  results: z.array(parsedNameIdeaSchema).length(NAME_IDEA_COUNT),
});

type ParsedNameIdea = z.infer<typeof parsedNameIdeaSchema>;
type ParsedGenerateResponse = z.infer<typeof parsedGenerateResponseSchema>;

const namingTextFormat = zodTextFormat(
  parsedGenerateResponseSchema,
  "nameharbor_generation",
);

function normalizeInputText(value: string, maxLength: number) {
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function normalizeListInput(values: string[] | undefined) {
  const seen = new Set<string>();

  return (values ?? [])
    .map((value) => normalizeInputText(value, MAX_LIST_ITEM_LENGTH).toLowerCase())
    .filter((value) => /^[a-z0-9][a-z0-9 -]*$/.test(value))
    .filter((value) => {
      if (!value || seen.has(value)) {
        return false;
      }

      seen.add(value);
      return true;
    })
    .slice(0, MAX_LIST_LENGTH);
}

function hasUsableCharacters(value: string) {
  return /[a-z0-9]/i.test(value);
}

function normalizeName(value: string) {
  return value
    .replace(/[`"'.,:;!?()[\]{}]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeReason(value: string) {
  const cleaned = value
    .replace(/\s+/g, " ")
    .replace(/[`"]/g, "")
    .trim();
  const firstSentence = cleaned.match(/^[^.?!]+[.?!]?/);
  return (firstSentence?.[0] ?? cleaned).trim().slice(0, 140);
}

function normalizeDescriptor(value: string, maxLength: number) {
  return value
    .replace(/\s+/g, " ")
    .replace(/[`"]/g, "")
    .trim()
    .slice(0, maxLength);
}

function normalizeComparisonKey(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function isTooGenericName(value: string) {
  const genericNames = new Set([
    "global",
    "solutions",
    "services",
    "group",
    "company",
    "business",
    "ventures",
    "enterprises",
    "holdings",
    "trading",
    "brands",
  ]);

  const normalized = value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  return normalized.length > 0 && normalized.every((part) => genericNames.has(part));
}

function isValidNameCandidate(name: string) {
  if (!name || name.length > 28) {
    return false;
  }

  if (name.split(" ").length > 3) {
    return false;
  }

  if (/[\/\\|@#$%^*_+=~]/.test(name)) {
    return false;
  }

  if (!hasUsableCharacters(name) || isTooGenericName(name)) {
    return false;
  }

  return true;
}

function isValidDomainLabel(domainVersion: string) {
  return (
    /^[a-z0-9-]+$/.test(domainVersion) &&
    !/--/.test(domainVersion) &&
    domainVersion.length >= 3 &&
    domainVersion.length <= 18
  );
}

function toNamingBrief(
  payload: unknown,
): { ok: true; brief: GenerateNamesApiRequest } | { ok: false; message: string } {
  const parsedPayload = requestPayloadSchema.safeParse(payload);

  if (!parsedPayload.success) {
    return { ok: false, message: "Invalid request payload." };
  }

  const businessType = normalizeInputText(
    parsedPayload.data.businessType,
    MAX_BUSINESS_TYPE_LENGTH,
  );

  if (!businessType) {
    return { ok: false, message: "A business type is required to generate names." };
  }

  if (!hasUsableCharacters(businessType) || businessType.length < 2) {
    return { ok: false, message: "Please enter a more specific business type." };
  }

  return {
    ok: true,
    brief: {
      businessType,
      country: parsedPayload.data.country ?? "UAE",
      language: parsedPayload.data.language ?? "Bilingual",
      tone: parsedPayload.data.tone ?? "Modern",
      style: parsedPayload.data.style ?? "Brandable",
      businessDescription: normalizeInputText(
        parsedPayload.data.businessDescription ?? "",
        MAX_DESCRIPTION_LENGTH,
      ),
      keywords: normalizeListInput(parsedPayload.data.keywords),
      avoidWords: normalizeListInput(parsedPayload.data.avoidWords),
      targetAudience: parsedPayload.data.targetAudience ?? "General consumers",
    },
  };
}

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  return new OpenAI({ apiKey });
}

function buildInstructions() {
  return [
    "You create startup names for NameHarbor.",
    "Return exactly six launch-ready business names.",
    "Keep name fields concise and commercially credible.",
    "Keep reason, tagline, brandDirection, and logoDirection short and clear.",
    "Avoid generic, awkward, or literal company names.",
  ].join(" ");
}

function buildPrompt(brief: GenerateNamesApiRequest) {
  return JSON.stringify(
    {
      task: "Generate six founder-ready business naming ideas for NameHarbor.",
      brief,
      guidance: {
        output_rules: [
          "Use the selected country, language, tone, style, and audience as strong constraints.",
          "Preserve regional flavor when requested, but keep names globally usable.",
          "Prefer cleaner, more premium names over descriptive or clunky names.",
          "Avoid the words listed in avoidWords.",
          "Use keywords only when they improve quality naturally.",
          "Keep reasons to one short sentence.",
          "Keep tagline, brandDirection, and logoDirection concise and practical.",
        ],
      },
    },
    null,
    2,
  );
}

function isParsedGenerateResponse(value: unknown): value is ParsedGenerateResponse {
  return parsedGenerateResponseSchema.safeParse(value).success;
}

function toNameIdea(item: ParsedNameIdea, brief: GenerateNamesApiRequest): NameIdea | null {
  const name = normalizeName(item.name);
  const reason = normalizeReason(item.reason);
  const tagline = normalizeDescriptor(item.tagline, 96);
  const brandDirection = normalizeDescriptor(item.brandDirection, 120);
  const logoDirection = normalizeDescriptor(item.logoDirection, 120);

  if (!isValidNameCandidate(name) || !reason || !tagline || !brandDirection || !logoDirection) {
    return null;
  }

  const domainVersion = sanitizeDomainLabel(item.domainVersion || name);

  if (!isValidDomainLabel(domainVersion)) {
    return null;
  }

  return {
    name,
    reason,
    domainVersion,
    suggestedDomains: getSuggestedDomains(domainVersion, brief.country),
    tagline,
    brandDirection,
    logoDirection,
  };
}

function validateResults(
  parsed: unknown,
  brief: GenerateNamesApiRequest,
): GenerateNamesApiResponse {
  if (!isParsedGenerateResponse(parsed)) {
    throw new Error("Structured output was missing the expected results array.");
  }

  const seenNames = new Set<string>();
  const seenDomains = new Set<string>();
  const results: NameIdea[] = [];

  for (const item of parsed.results) {
    const idea = toNameIdea(item, brief);

    if (!idea) {
      continue;
    }

    const nameKey = normalizeComparisonKey(idea.name);
    const domainKey = normalizeComparisonKey(idea.domainVersion);
    const containsAvoidWord = brief.avoidWords.some((word) => nameKey.includes(normalizeComparisonKey(word)));

    if (
      !nameKey ||
      !domainKey ||
      containsAvoidWord ||
      seenNames.has(nameKey) ||
      seenDomains.has(domainKey)
    ) {
      continue;
    }

    seenNames.add(nameKey);
    seenDomains.add(domainKey);
    results.push(idea);

    if (results.length === NAME_IDEA_COUNT) {
      break;
    }
  }

  if (results.length < MIN_RESULTS_TO_RETURN) {
    throw new Error("Structured output did not contain enough usable naming ideas.");
  }

  return { results };
}

function logStructuredOutputFailure(error: unknown, parsed: unknown) {
  const parsedPreview =
    parsed && typeof parsed === "object"
      ? JSON.stringify(parsed).slice(0, 400)
      : String(parsed ?? "null");

  console.error("Structured naming output validation failed", {
    error: error instanceof Error ? error.message : "Unknown validation error",
    parsedPreview,
  });
}

function getOutputPreview(response: {
  output?: unknown;
  output_text?: string | null;
}) {
  if (typeof response.output_text === "string" && response.output_text.trim()) {
    return response.output_text.trim().slice(0, 400);
  }

  if (Array.isArray(response.output) && response.output.length > 0) {
    try {
      return JSON.stringify(response.output[0]).slice(0, 400);
    } catch {
      return "[unserializable output item]";
    }
  }

  return null;
}

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    console.error("Name generation misconfiguration: missing OPENAI_API_KEY.");
    return NextResponse.json(
      { error: "Unable to generate names right now. Please try again." },
      { status: 500 },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const briefResult = toNamingBrief(payload);

  if (!briefResult.ok) {
    return NextResponse.json(
      { error: briefResult.message },
      { status: 400 },
    );
  }

  const brief = briefResult.brief;

  try {
    const client = getClient();
    const abortController = new AbortController();
    const timeoutId = setTimeout(() => {
      abortController.abort();
    }, PROVIDER_TIMEOUT_MS);

    let response: Awaited<ReturnType<typeof client.responses.parse>>;

    try {
      response = await client.responses.parse(
        {
          model: OPENAI_MODEL,
          instructions: buildInstructions(),
          input: buildPrompt(brief),
          max_output_tokens: 1100,
          text: {
            format: namingTextFormat,
            verbosity: "low",
          },
        },
        {
          signal: abortController.signal,
        },
      );
    } finally {
      clearTimeout(timeoutId);
    }

    const parsed = response.output_parsed;

    if (!parsed) {
      console.error("OpenAI returned no structured naming payload.", {
        responseId: response.id,
        status: response.status,
        incompleteDetails: response.incomplete_details ?? null,
        hasOutput: Array.isArray(response.output),
        outputPreview: getOutputPreview(response),
      });

      return NextResponse.json(
        { error: "Unable to generate names right now. Please try again." },
        { status: 500 },
      );
    }

    try {
      const safeResponse = validateResults(parsed, brief);
      return NextResponse.json(safeResponse);
    } catch (validationError) {
      logStructuredOutputFailure(validationError, parsed);

      return NextResponse.json(
        { error: "Unable to generate names right now. Please try again." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Name generation failed", {
      error: error instanceof Error ? error.message : "Unknown server error",
      isAbortError:
        error instanceof Error &&
        (error.name === "AbortError" || error.name === "APIConnectionTimeoutError"),
      model: OPENAI_MODEL,
    });

    return NextResponse.json(
      { error: "Unable to generate names right now. Please try again." },
      { status: 500 },
    );
  }
}
