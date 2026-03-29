import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

const steps = [
  {
    title: "Step 1: Enter your naming brief",
    description:
      "Start with the essentials: your business type, the market you want to serve, your preferred language, and the tone you want the brand to project.",
  },
  {
    title: "Step 2: Generate name directions",
    description:
      "NameHarbor turns that brief into multiple naming paths so you can compare different styles instead of getting stuck on a single idea too early.",
  },
  {
    title: "Step 3: Review domain-friendly options",
    description:
      "Each direction is shaped to feel shorter, cleaner, and easier to imagine as a working domain for UAE and regional markets.",
  },
  {
    title: "Step 4: Move toward domain registration",
    description:
      "Once a direction feels right, you can shortlist your best options and move toward checking availability and securing the strongest domain path.",
  },
] as const;

export const metadata: Metadata = {
  title: "How It Works | NameHarbor",
  description:
    "Learn how NameHarbor helps founders move from a stronger naming brief to domain-friendly brand-ready name directions.",
};

export default function HowItWorksPage() {
  return (
    <main className="flex-1">
      <PageIntro
        eyebrow="How It Works"
        title="A simple naming flow for founders who need clarity fast"
        description="NameHarbor is designed to reduce the early naming mess. Instead of jumping straight into random words, it helps you move through a practical four-step process."
      />

      <section className="section-shell section-spacing">
        <div className="grid gap-6 lg:grid-cols-2">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="content-card"
            >
              <p className="text-sm font-medium text-[var(--highlight)]">0{index + 1}</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                {step.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--foreground-soft)]">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="content-card mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="section-kicker">Ready to try it</span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Turn your brief into brand-ready naming directions.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--foreground-soft)]">
              The generator now returns live AI naming ideas with domain paths,
              tagline starters, and light brand direction.
            </p>
          </div>
          <Link href="/generator" className="button-primary px-6">
            Open Generator
          </Link>
        </div>
      </section>
    </main>
  );
}
