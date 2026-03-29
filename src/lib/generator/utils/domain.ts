import type { Country } from "@/src/lib/generator/types";
import { normalizeText } from "@/src/lib/generator/utils/text";

const countryTlds: Record<Country, string> = {
  UAE: "ae",
  "Saudi Arabia": "sa",
  Qatar: "qa",
  Oman: "om",
  Kuwait: "kw",
  Bahrain: "bh",
  Other: "co",
};

export function sanitizeDomainLabel(value: string) {
  const domainVersion = normalizeText(value).replace(/\s+/g, "");
  return domainVersion || "brandidea";
}

export function getSuggestedDomains(domainVersion: string, country: Country) {
  const localTld = countryTlds[country];
  if (localTld === "co") {
    return [
      `${domainVersion}.com`,
      `${domainVersion}.co`,
      `${domainVersion}.studio`,
    ];
  }

  return [
    `${domainVersion}.com`,
    `${domainVersion}.${localTld}`,
    `${domainVersion}.co`,
  ];
}
