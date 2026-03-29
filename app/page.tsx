import Link from "next/link";
import { NameGenerator } from "@/components/name-generator";
import { brand } from "@/src/lib/brand";

const proofPoints = [
  "Guided naming brief",
  "Domain-friendly outputs",
  "Tagline and logo direction",
] as const;

const valueProps = brand.pillars;

const faqs = [
  {
    question: "What makes NameHarbor different from a basic name generator?",
    answer:
      "NameHarbor starts with a stronger founder brief, then returns names with domain-ready versions, taglines, and light brand direction so each idea feels closer to launch quality.",
  },
  {
    question: "Can I guide the AI away from certain naming directions?",
    answer:
      "Yes. You can add up to three keywords, list words to avoid, and give a short business description to make the outputs more tailored and more useful.",
  },
  {
    question: "Is it suitable for bilingual or Gulf-market brands?",
    answer:
      "Yes. The generator is designed to stay globally usable while still supporting Arabic, English, and bilingual naming direction with regional sensitivity.",
  },
] as const;

export default function Home() {
  return (
    <main className="flex-1">
      <NameGenerator
        variant="split"
        generatorId="homepage-generator"
        resultsId="homepage-results"
        hero={
          <>
            <span className="section-kicker">NameHarbor</span>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[4.15rem] lg:leading-[1.02]">
              {brand.tagline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
              {brand.oneLiner}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--foreground-muted)]">
              Start with the essentials, add optional context only if it helps,
              and move from business brief to names, domains, and light brand
              direction in one calm flow.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#homepage-generator" className="button-primary px-6">
                Start your naming brief
              </Link>
              <Link href="/how-it-works" className="button-secondary px-6 py-3">
                See how it works
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {proofPoints.map((item) => (
                <span key={item} className="info-chip">
                  {item}
                </span>
              ))}
            </div>
            <section aria-label="Value highlights" className="mt-12 grid gap-4 sm:grid-cols-3">
              {valueProps.map((item) => (
                <article
                  key={item.title}
                  className="content-card-soft"
                >
                  <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--foreground-soft)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </section>
          </>
        }
      />

      <section className="section-divider">
        <div className="section-shell grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <span className="section-kicker">What You Get</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              A clearer path from first idea to shortlist.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--foreground-soft)]">
              NameHarbor is designed to reduce naming friction. The product helps
              founders focus on the brief, compare stronger options, and move
              toward a more confident shortlist.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <article className="content-card-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Guided input
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
                A stronger brief structure that makes it obvious what matters first.
              </p>
            </article>
            <article className="content-card-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Cleaner outputs
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
                Names, domain versions, tagline starters, and brand context in one view.
              </p>
            </article>
            <article className="content-card-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Faster decisions
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
                A calmer comparison flow so promising directions are easier to review and save.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="section-divider scroll-mt-28"
      >
        <div className="section-shell grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <span className="section-kicker">FAQ</span>
            <h2
              id="faq-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]"
            >
              Answers for founders before the name becomes the brand.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--foreground-soft)]">
              Strong naming decisions need clarity, not more noise. These are
              the questions founders usually ask before they narrow a shortlist.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="content-card-soft"
              >
                <h3 className="text-lg font-semibold text-[var(--foreground)]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
