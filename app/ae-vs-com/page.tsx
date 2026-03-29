import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

const sections = [
  {
    title: "When .ae makes sense",
    description:
      "Choose .ae when your business is primarily built for the UAE. It can feel more local, more relevant to customers in-market, and often more aligned with a founder's first geographic focus.",
  },
  {
    title: "When .com makes sense",
    description:
      "Choose .com when you want broader international reach, expect cross-border traffic, or want a domain extension that feels familiar to a wider audience from day one.",
  },
  {
    title: "Why some businesses choose both",
    description:
      "Many founders secure both .ae and .com when they can. That gives them local relevance in the UAE while still protecting the broader brand and reducing confusion later.",
  },
] as const;

export const metadata: Metadata = {
  title: ".ae vs .com | NameHarbor",
  description:
    "Practical guidance for founders deciding between .ae and .com domain strategies for UAE and regional businesses.",
};

export default function AeVsComPage() {
  return (
    <main className="flex-1">
      <PageIntro
        eyebrow="Domain Strategy"
        title=".ae vs .com: choosing the right domain path for an early brand"
        description="There is no universal answer. The best choice depends on your market focus, your growth ambitions, and how local or international you want your brand to feel in the early stage."
      />

      <section className="section-shell section-spacing">
        <div className="grid gap-6 lg:grid-cols-3">
          {sections.map((section) => (
            <article
              key={section.title}
              className="content-card"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                {section.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--foreground-soft)]">
                {section.description}
              </p>
            </article>
          ))}
        </div>

        <div className="content-card mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="section-kicker">Next step</span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Explore names with both branding and domain fit in mind.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--foreground-soft)]">
              Use the generator to compare ideas before you decide whether your
              strongest path should lean local, international, or both.
            </p>
          </div>
          <Link href="/generator" className="button-primary px-6">
            Start Generator
          </Link>
        </div>
      </section>
    </main>
  );
}
