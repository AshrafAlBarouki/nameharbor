import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

const sections = [
  {
    title: "Submitted form data",
    body: "When you use the NameHarbor generator, you may provide details such as your business type, market, language, tone, style, business description, keywords, avoid words, and target audience. This information helps power the product experience and may be reviewed internally to improve the tool over time.",
  },
  {
    title: "Analytics",
    body: "We may use basic analytics tools to understand how visitors use the site, which pages are most useful, and where the product experience can be improved. Analytics data is typically used in aggregated form.",
  },
  {
    title: "Cookies",
    body: "NameHarbor may use cookies or similar technologies to support site functionality, measure traffic, and improve performance. You can usually manage cookies through your browser settings.",
  },
  {
    title: "Contact",
    body: "If you have questions about this privacy policy or how your information is handled, you can contact us at hello@getnameharbor.com.",
  },
  {
    title: "Updates",
    body: "This policy is intended as a simple MVP privacy notice and may be updated as NameHarbor evolves. Please review this page periodically for the latest version.",
  },
] as const;

export const metadata: Metadata = {
  title: "Privacy Policy | NameHarbor",
  description:
    "Review the NameHarbor MVP privacy policy for form data, analytics, cookies, contact details, and policy updates.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1">
      <PageIntro
        eyebrow="Privacy Policy"
        title="A simple privacy policy for the NameHarbor MVP"
        description="This page is a generic and editable privacy policy for the current early-stage version of NameHarbor. It can be expanded later as the product, analytics, and legal requirements evolve."
      />

      <section className="section-shell section-spacing max-w-4xl">
        <div className="space-y-5">
          {sections.map((section) => (
            <article
              key={section.title}
              className="content-card"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                {section.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--foreground-soft)]">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
