import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Contact | NameHarbor",
  description:
    "Get in touch with NameHarbor for questions, feedback, or early product conversations.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageIntro
        eyebrow="Contact"
        title="Reach out to NameHarbor"
        description="If you have questions, feedback, or want to share what you are building, feel free to get in touch."
      />

      <section className="section-shell section-spacing max-w-4xl">
        <article className="content-card">
          <span className="section-kicker">Contact details</span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Contact details
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--foreground-soft)]">
            Email:{" "}
            <a
              href="mailto:hello@getnameharbor.com"
              className="font-medium text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4"
            >
              hello@getnameharbor.com
            </a>
          </p>
          <p className="mt-4 text-sm leading-7 text-[var(--foreground-soft)]">
            Response times may vary, especially while NameHarbor is still in an
            early MVP stage.
          </p>
        </article>

        <div className="content-card mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
              Prefer to explore first?
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--foreground-soft)]">
              You can try the full naming flow and review mock outputs before
              reaching out.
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
