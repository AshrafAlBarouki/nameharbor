import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | NameHarbor",
  description:
    "Read the NameHarbor affiliate disclosure for future referral links and commissions.",
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="flex-1">
      <PageIntro
        eyebrow="Affiliate Disclosure"
        title="A simple disclosure about future referral links"
        description="NameHarbor may include referral links in the future. If that happens, we may earn a commission from certain links or partner recommendations at no extra cost to you."
      />

      <section className="section-shell section-spacing max-w-4xl">
        <article className="content-card">
          <span className="section-kicker">What this means</span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            What this means
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--foreground-soft)]">
            If NameHarbor recommends tools, domain services, or related
            products, some of those links may become affiliate links in the
            future. We aim to keep any such references transparent and useful,
            with founder trust coming first.
          </p>
        </article>
      </section>
    </main>
  );
}
