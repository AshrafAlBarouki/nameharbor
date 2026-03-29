import type { RefObject } from "react";
import { ResultCard } from "@/components/result-card";
import { type GeneratorResponse, type NameIdea } from "@/src/lib/generator";

type CopyState = Record<string, string>;
type SavedState = Record<string, boolean>;

type ResultsSectionProps = {
  resultsId: string;
  resultsLabel: string;
  resultsTitle: string;
  resultsDescription: string;
  isLoading: boolean;
  response: GeneratorResponse | null;
  errorMessage?: string;
  savedIdeas: SavedState;
  copyState: CopyState;
  onRegenerateIdeas: () => void;
  onClearResults: () => void;
  onCopyName: (idea: NameIdea) => void;
  onCopyDomain: (idea: NameIdea) => void;
  onToggleSave: (idea: NameIdea) => void;
  getFeedbackKey: (name: string, target: "name" | "domain") => string;
  resultsRef: RefObject<HTMLElement | null>;
};

export function ResultsSection({
  resultsId,
  resultsLabel,
  resultsTitle,
  resultsDescription,
  isLoading,
  response,
  errorMessage,
  savedIdeas,
  copyState,
  onRegenerateIdeas,
  onClearResults,
  onCopyName,
  onCopyDomain,
  onToggleSave,
  getFeedbackKey,
  resultsRef,
}: ResultsSectionProps) {
  const brief = response?.brief ?? null;
  const results = response?.ideas ?? [];
  const savedCount = Object.values(savedIdeas).filter(Boolean).length;

  return (
    <section
      id={resultsId}
      aria-labelledby={`${resultsId}-heading`}
      className="section-shell scroll-mt-28 py-16 lg:py-22"
      ref={resultsRef}
    >
      <div className="rounded-[2.2rem] border border-[rgba(16,26,34,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(252,250,246,0.92)_100%)] p-6 shadow-[0_18px_42px_rgba(24,34,45,0.05)] sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 border-b border-[rgba(16,26,34,0.08)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="section-kicker">{resultsLabel}</span>
            <h2
              id={`${resultsId}-heading`}
              className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]"
            >
              {resultsTitle}
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--foreground-soft)]">
              {brief
                ? `Showing naming directions for a ${brief.tone.toLowerCase()} ${brief.language.toLowerCase()} brief in ${brief.country}.`
                : resultsDescription}
            </p>
          </div>

          {brief ? (
            <div className="flex flex-wrap gap-2">
              {[brief.country, brief.language, brief.tone, brief.style, brief.targetAudience].map((item) => (
                <span key={item} className="info-chip">
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {brief ? (
          <div className="mt-6 rounded-[1.6rem] border border-[rgba(16,26,34,0.08)] bg-white/82 p-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[var(--foreground-muted)]">Current brief</p>
                <p className="text-sm leading-6 text-[var(--foreground-soft)]">
                  {response?.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="info-chip">{results.length} ideas</span>
                  <span className="info-chip">{savedCount} saved</span>
                  <span className="info-chip">Provider: {response?.provider ?? "openai"}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onRegenerateIdeas}
                  disabled={isLoading}
                  className="button-secondary"
                >
                  Regenerate ideas
                </button>
                <button
                  type="button"
                  onClick={onClearResults}
                  disabled={isLoading}
                  className="button-secondary"
                >
                  Clear results
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-8" aria-live="polite">
          {errorMessage ? (
            <div className="mb-5 rounded-[1.5rem] border border-red-200 bg-red-50/92 px-5 py-4 text-sm text-red-800">
              {errorMessage}
            </div>
          ) : null}

          {isLoading ? (
            <div
              className="rounded-[1.8rem] border border-dashed border-[rgba(62,107,111,0.24)] bg-white/76 p-8 text-center"
              role="status"
            >
              <p className="text-lg font-semibold text-[var(--foreground)]">
                Generating your brand-ready naming directions...
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
                Reading the brief, shaping the naming territory, and preparing taglines,
                domain versions, and logo direction.
              </p>
              <div className="mt-6 grid gap-3 text-left sm:grid-cols-3" aria-hidden="true">
                {["Reading the brief", "Generating names", "Shaping the brand feel"].map((step) => (
                  <div
                    key={step}
                    className="rounded-2xl border border-[rgba(16,26,34,0.08)] bg-white/80 px-4 py-3 text-sm font-medium text-[var(--foreground-soft)]"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {results.map((result) => (
                <ResultCard
                  key={result.name}
                  idea={result}
                  isSaved={Boolean(savedIdeas[result.name])}
                  nameFeedback={copyState[getFeedbackKey(result.name, "name")]}
                  domainFeedback={copyState[getFeedbackKey(result.name, "domain")]}
                  onCopyName={onCopyName}
                  onCopyDomain={onCopyDomain}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[1.8rem] border border-dashed border-[rgba(62,107,111,0.24)] bg-white/74 p-8">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-lg font-semibold text-[var(--foreground)]">
                  Your naming directions will appear here.
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--foreground-soft)]">
                  Start with a clear business type, then add optional context like audience,
                  keywords, and avoid words to unlock richer brand-ready outputs.
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="content-card-soft p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                    Step 1
                  </p>
                  <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                    Build a stronger naming brief
                  </p>
                </div>
                <div className="content-card-soft p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                    Step 2
                  </p>
                  <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                    Generate names and brand context
                  </p>
                </div>
                <div className="content-card-soft p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                    Step 3
                  </p>
                  <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                    Compare domains, logo directions, and favorites
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
