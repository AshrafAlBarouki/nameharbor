import type {
  GeneratorResponse,
  NameIdea,
  NamingBrief,
  Country,
  Language,
  Style,
  Tone,
} from "@/src/lib/generator/types";
import { formatBriefSummary, getLeadWord, normalizeText } from "@/src/lib/generator/utils/text";
import { composeName, createBlend } from "@/src/lib/generator/utils/nameAssembly";
import {
  getSuggestedDomains,
  sanitizeDomainLabel,
} from "@/src/lib/generator/utils/domain";

type BusinessProfile = {
  nouns: readonly string[];
  descriptors: readonly string[];
};

const toneRoots: Record<Tone, readonly string[]> = {
  Modern: ["Nova", "Axis", "Loop", "Nexa", "Slate", "Pulse"],
  Luxury: ["Pearl", "Maison", "Reserve", "Opal", "Velour", "Crest"],
  Elegant: ["Aster", "Lune", "Serein", "Vale", "Avenue", "Ivory"],
  Bold: ["Forge", "Atlas", "Vault", "Edge", "Thrive", "Summit"],
  Playful: ["Sunny", "Mingle", "Poppy", "Whirl", "Jolly", "Bouncy"],
  Traditional: ["Heritage", "Majlis", "Legacy", "Roots", "Diyar", "Souk"],
};

const languageRoots: Record<Language, readonly string[]> = {
  English: ["Harbor", "North", "Foundry", "Lane", "Bridge", "Cove"],
  Arabic: ["Noor", "Safa", "Diyar", "Rimal", "Najm", "Bahar"],
  Bilingual: ["Noor", "Harbor", "Safa", "Avenue", "Rimal", "Bridge"],
};

const countryRoots: Record<Country, readonly string[]> = {
  UAE: ["Dune", "Palm", "Marina", "Emir"],
  "Saudi Arabia": ["Najd", "Palm", "Desert", "Crest"],
  Qatar: ["Pearl", "Bay", "Dune", "Harbor"],
  Oman: ["Bahar", "Coast", "Cliff", "Sail"],
  Kuwait: ["Cove", "Pearl", "Rise", "Harbor"],
  Bahrain: ["Pearl", "Isle", "Bay", "Wave"],
  Other: ["Atlas", "Vista", "North", "Harbor"],
};

const styleRoots: Record<Style, readonly string[]> = {
  Short: ["One", "Co", "Lab", "Hub"],
  Brandable: ["Studio", "Works", "Flow", "Co"],
  Descriptive: ["Group", "Partners", "Solutions", "House"],
  Premium: ["Atelier", "Reserve", "Maison", "Collection"],
  Local: ["Souk", "Majlis", "House", "Collective"],
  International: ["Global", "Collective", "World", "Studio"],
};

function getBusinessProfile(businessType: string): BusinessProfile {
  const normalized = normalizeText(businessType);

  if (/(salon|beauty|spa|skincare|cosmetic|makeup)/.test(normalized)) {
    return {
      nouns: ["Studio", "Salon", "Glow", "House", "Beauty"],
      descriptors: ["Silk", "Bloom", "Velvet", "Aura", "Luna"],
    };
  }
  if (/(cafe|coffee|restaurant|bakery|kitchen|food|dining)/.test(normalized)) {
    return {
      nouns: ["Cafe", "Kitchen", "Table", "Roastery", "Bistro"],
      descriptors: ["Saffron", "Olive", "Amber", "Cedar", "Clay"],
    };
  }
  if (/(ecommerce|store|shop|retail|market)/.test(normalized)) {
    return {
      nouns: ["Store", "Market", "Cart", "Co", "Goods"],
      descriptors: ["Orbit", "Lumen", "Cove", "Drift", "Ever"],
    };
  }
  if (/(real estate|property|properties|brokerage|realty)/.test(normalized)) {
    return {
      nouns: ["Properties", "Estates", "Residences", "Living", "Spaces"],
      descriptors: ["Crest", "Haven", "Apex", "Harbor", "Vista"],
    };
  }
  if (/(agency|marketing|design|studio|creative|branding)/.test(normalized)) {
    return {
      nouns: ["Studio", "Agency", "Works", "Collective", "Lab"],
      descriptors: ["Signal", "Frame", "North", "Canvas", "Pixel"],
    };
  }
  if (/(tech|software|app|saas|ai|data|platform)/.test(normalized)) {
    return {
      nouns: ["Labs", "Cloud", "Stack", "Flow", "Systems"],
      descriptors: ["Vertex", "Orbit", "Pulse", "Qube", "Signal"],
    };
  }

  return {
    nouns: ["Studio", "Works", "Collective", "Co", "Group"],
    descriptors: ["Harbor", "North", "Peak", "Cove", "Nexa"],
  };
}

function buildReason(
  name: string,
  brief: NamingBrief,
  profile: BusinessProfile,
  index: number,
) {
  const businessLabel = brief.businessType.trim() || "new venture";
  const keywordLabel = getLeadWord(brief.keywords[0] ?? "");
  const regionalText =
    brief.language === "English"
      ? "keeps the direction broadly international."
      : brief.language === "Arabic"
        ? "adds a more regional feel for Gulf audiences."
        : "balances Arabic familiarity with English brand clarity.";
  const toneText = brief.tone.toLowerCase();
  const styleText = brief.style.toLowerCase();
  const keywordText = keywordLabel
    ? ` It lightly echoes "${keywordLabel}" from the brief.`
    : "";

  const templates = [
    `${name} gives a ${toneText} feel for a ${businessLabel.toLowerCase()} concept and uses a ${styleText} structure that stays easy to brand in ${brief.country}.`,
    `This option pairs ${profile.nouns[0].toLowerCase()}-style clarity with a ${toneText} tone, helping the name feel commercial and memorable. ${regionalText}${keywordText}`,
    `Designed for ${brief.country}, this direction leans ${styleText} and domain-friendly while still sounding distinct for a ${businessLabel.toLowerCase()} brand.${keywordText}`,
  ];

  return templates[index % templates.length];
}

function buildTagline(name: string, brief: NamingBrief) {
  const descriptors = {
    Modern: "Built for the next chapter.",
    Luxury: "Quiet luxury, clearly expressed.",
    Elegant: "Refined presence for thoughtful brands.",
    Bold: "Made to stand out with clarity.",
    Playful: "Bright energy with brand polish.",
    Traditional: "Heritage feel, shaped for today.",
  } as const;

  return `${name}. ${descriptors[brief.tone]}`;
}

function buildBrandDirection(brief: NamingBrief) {
  const audienceText =
    brief.targetAudience === "General consumers"
      ? "broad-market appeal"
      : `${brief.targetAudience.toLowerCase()} focus`;

  return `${brief.tone} ${brief.style.toLowerCase()} positioning with ${audienceText} and ${brief.country.toLowerCase()} market sensitivity.`;
}

function buildLogoDirection(brief: NamingBrief, index: number) {
  const logoStyles = [
    "Minimal wordmark with calm spacing and a harbor-line accent.",
    "Refined serif wordmark with a subtle horizon motif.",
    "Clean sans wordmark with a compact monogram mark.",
  ] as const;

  const regionalAccent =
    brief.language === "English"
      ? " Keep it globally legible."
      : " Keep it bilingual-friendly and regionally warm.";

  return `${logoStyles[index % logoStyles.length]}${regionalAccent}`;
}

function createIdeas(brief: NamingBrief): NameIdea[] {
  const profile = getBusinessProfile(brief.businessType);
  const toneWords = toneRoots[brief.tone];
  const languageWords = languageRoots[brief.language];
  const countryWords = countryRoots[brief.country];
  const styleWords = styleRoots[brief.style];

  const businessWord = getLeadWord(brief.businessType);
  const keywordWord = getLeadWord(brief.keywords[0] ?? "");
  const anchorWord = keywordWord || businessWord || toneWords[0];
  const regionalWord =
    brief.language === "English" ? toneWords[1] : languageWords[0];
  const localWord =
    brief.style === "Local" || brief.language !== "English"
      ? countryWords[0]
      : languageWords[1];
  const premiumWord =
    brief.tone === "Luxury" || brief.style === "Premium"
      ? styleWords[0]
      : profile.nouns[1];
  const descriptiveWord =
    brief.style === "Descriptive" ? profile.nouns[0] : profile.nouns[2];

  const candidates = [
    brief.style === "Short"
      ? createBlend(anchorWord, profile.descriptors[0])
      : composeName(anchorWord, descriptiveWord),
    brief.style === "Brandable"
      ? createBlend(anchorWord, regionalWord)
      : composeName(regionalWord, premiumWord),
    composeName(localWord, profile.nouns[3]),
    composeName(countryWords[1], styleWords[2]),
    composeName(toneWords[2], keywordWord || profile.descriptors[1]),
    brief.style === "Premium"
      ? composeName(anchorWord, "Reserve")
      : composeName(profile.descriptors[2], styleWords[0]),
    composeName(languageWords[2], profile.nouns[4]),
    createBlend(countryWords[2], anchorWord),
    composeName(profile.descriptors[3], styleWords[3]),
  ];

  const uniqueNames = candidates.filter(
    (candidate, index, allCandidates) =>
      candidate &&
      allCandidates.findIndex(
        (existingCandidate) =>
          existingCandidate.toLowerCase() === candidate.toLowerCase(),
      ) === index,
  );

  return uniqueNames.slice(0, 6).map((name, index) => {
    const domainVersion = sanitizeDomainLabel(name);

    return {
      name,
      reason: buildReason(name, brief, profile, index),
      domainVersion,
      suggestedDomains: getSuggestedDomains(domainVersion, brief.country),
      tagline: buildTagline(name, brief),
      brandDirection: buildBrandDirection(brief),
      logoDirection: buildLogoDirection(brief, index),
    };
  });
}

export function generateMockGeneratorResponse(
  brief: NamingBrief,
): GeneratorResponse {
  const ideas = createIdeas(brief);

  return {
    provider: "mock",
    brief,
    ideas,
    summary: formatBriefSummary(brief),
    generatedAt: new Date().toISOString(),
  };
}
