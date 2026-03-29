export type ResultActionKey =
  | "check_com"
  | "check_ae"
  | "get_hosting"
  | "get_business_email";

export type ResultActionLink = {
  key: ResultActionKey;
  label: string;
  href: string;
};

const partnerLinks = {
  domainSearchBase: "https://www.namecheap.com/domains/registration/results/?domain=",
  hostingBase: "https://www.namecheap.com/hosting/shared/",
  businessEmailBase: "https://workspace.google.com/intl/en/pricing.html",
} as const;

function buildQueryUrl(base: string, params: Record<string, string>) {
  const url = new URL(base);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  return url.toString();
}

export function getResultActionLinks(domainVersion: string): ResultActionLink[] {
  const normalizedDomain = domainVersion.trim().toLowerCase();
  const comDomain = `${normalizedDomain}.com`;
  const aeDomain = `${normalizedDomain}.ae`;

  return [
    {
      key: "check_com",
      label: "Check .com",
      href: `${partnerLinks.domainSearchBase}${encodeURIComponent(comDomain)}`,
    },
    {
      key: "check_ae",
      label: "Check .ae",
      href: `${partnerLinks.domainSearchBase}${encodeURIComponent(aeDomain)}`,
    },
    {
      key: "get_hosting",
      label: "Get hosting",
      href: buildQueryUrl(partnerLinks.hostingBase, {
        utm_source: "nameharbor",
        utm_medium: "result_card",
        domain: comDomain,
      }),
    },
    {
      key: "get_business_email",
      label: "Get business email",
      href: buildQueryUrl(partnerLinks.businessEmailBase, {
        utm_source: "nameharbor",
        utm_medium: "result_card",
        domain: comDomain,
      }),
    },
  ];
}
