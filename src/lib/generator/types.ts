import {
  countries,
  languages,
  styles,
  targetAudiences,
  tones,
} from "@/src/lib/generator/options";

export type Country = (typeof countries)[number];
export type Language = (typeof languages)[number];
export type Tone = (typeof tones)[number];
export type Style = (typeof styles)[number];
export type TargetAudience = (typeof targetAudiences)[number];

export type NamingBrief = {
  businessType: string;
  country: Country;
  language: Language;
  tone: Tone;
  style: Style;
  businessDescription: string;
  keywords: string[];
  avoidWords: string[];
  targetAudience: TargetAudience;
};

export type NameIdea = {
  name: string;
  reason: string;
  domainVersion: string;
  suggestedDomains: string[];
  tagline: string;
  brandDirection: string;
  logoDirection: string;
};

export type GeneratorProviderId = "mock" | "openai" | "groq";

export type GeneratorResponse = {
  provider: GeneratorProviderId;
  brief: NamingBrief;
  ideas: NameIdea[];
  summary: string;
  generatedAt: string;
};

export type GenerateNamesApiRequest = NamingBrief;

export type GenerateNamesApiResponse = {
  results: NameIdea[];
};
