import type { FormEvent, ReactNode } from "react";
import {
  countries,
  languages,
  styles,
  targetAudiences,
  tones,
  type Country,
  type Language,
  type NamingBrief,
  type Style,
  type TargetAudience,
  type Tone,
} from "@/src/lib/generator";

type GeneratorFormCardProps = {
  compact?: boolean;
  generatorId: string;
  brief: NamingBrief;
  isLoading: boolean;
  helperText: string;
  headingLabel: string;
  headingTitle: string;
  headingDescription: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
  onBusinessTypeChange: (value: string) => void;
  onCountryChange: (value: Country) => void;
  onLanguageChange: (value: Language) => void;
  onToneChange: (value: Tone) => void;
  onStyleChange: (value: Style) => void;
  onBusinessDescriptionChange: (value: string) => void;
  onKeywordsChange: (value: string[]) => void;
  onAvoidWordsChange: (value: string[]) => void;
  onTargetAudienceChange: (value: TargetAudience) => void;
};

function FieldHint({ children }: { children: ReactNode }) {
  return <p className="field-note">{children}</p>;
}

function FieldLabel({
  children,
  required = false,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="field-label min-w-0">{children}</label>
      <span
        className={
          required
            ? "shrink-0 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]"
            : "shrink-0 rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--foreground-muted)]"
        }
      >
        {required ? "Required" : "Optional"}
      </span>
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--foreground)]">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-[var(--foreground-soft)]">
        {description}
      </p>
    </div>
  );
}

function FormSignal({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[rgba(16,26,34,0.08)] bg-white/82 px-3 py-1 text-[11px] font-medium tracking-[0.01em] text-[var(--foreground-soft)]">
      {children}
    </span>
  );
}

function parseCommaSeparatedList(value: string) {
  const seen = new Set<string>();

  return value
    .split(",")
    .map((item) => item.trim().replace(/\s+/g, " ").toLowerCase())
    .filter(Boolean)
    .filter((item) => {
      if (seen.has(item)) {
        return false;
      }

      seen.add(item);
      return true;
    })
    .slice(0, 3);
}

export function GeneratorFormCard({
  compact = false,
  generatorId,
  brief,
  isLoading,
  helperText,
  headingLabel,
  headingTitle,
  headingDescription,
  onSubmit,
  onBusinessTypeChange,
  onCountryChange,
  onLanguageChange,
  onToneChange,
  onStyleChange,
  onBusinessDescriptionChange,
  onKeywordsChange,
  onAvoidWordsChange,
  onTargetAudienceChange,
}: GeneratorFormCardProps) {
  const shellClassName = compact
    ? "surface-card scroll-mt-28 w-full max-w-xl rounded-[2rem] p-5 sm:p-7 lg:sticky lg:top-24"
    : "surface-card scroll-mt-28 mt-10 rounded-[2rem] p-5 sm:p-7";

  return (
    <section
      id={generatorId}
      aria-labelledby={`${generatorId}-heading`}
      className={shellClassName}
    >
      <div className="mb-8 border-b border-[var(--border)] pb-6">
        <span className="section-kicker">{headingLabel}</span>
        <h2
          id={`${generatorId}-heading`}
          className="mt-4 text-[1.85rem] font-semibold tracking-tight text-[var(--foreground)]"
        >
          {headingTitle}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--foreground-soft)]">
          {headingDescription}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <FormSignal>5 required fields</FormSignal>
          <FormSignal>Optional details improve specificity</FormSignal>
          <FormSignal>Takes about 1 minute</FormSignal>
        </div>
      </div>

      <form
        className="grid gap-7"
        onSubmit={onSubmit}
        aria-describedby={`${generatorId}-status`}
      >
        <div className="rounded-[1.6rem] border border-[var(--border)] bg-white/64 p-5 sm:p-6">
          <SectionIntro
            eyebrow="Step 1"
            title="Core brief"
            description="Start with the essentials. This is the information the generator needs most in order to give you useful names."
          />

          <div className="grid gap-5 min-w-0">
            <div className="field-shell">
              <FieldLabel required>What are you naming?</FieldLabel>
              <FieldHint>
                Be specific enough to set the direction. &quot;Skincare brand&quot; works
                better than just &quot;business.&quot;
              </FieldHint>
              <div className="flex flex-wrap gap-2">
                <FormSignal>Start here</FormSignal>
                <FormSignal>Most important field</FormSignal>
              </div>
              <label htmlFor={`${generatorId}-business-type`} className="sr-only">
                What are you naming?
              </label>
              <input
                id={`${generatorId}-business-type`}
                type="text"
                value={brief.businessType}
                onChange={(event) => onBusinessTypeChange(event.target.value)}
                placeholder="e.g. premium skincare brand, property advisory firm, modern cafe"
                autoComplete="organization-title"
                required
                aria-required="true"
                maxLength={80}
                className="field-input"
              />
            </div>

            <div className="field-shell">
              <FieldLabel>Business description</FieldLabel>
              <FieldHint>
                A short sentence can improve quality if your business has a clear niche or positioning.
              </FieldHint>
              <label htmlFor={`${generatorId}-business-description`} className="sr-only">
                Business description
              </label>
              <textarea
                id={`${generatorId}-business-description`}
                rows={3}
                value={brief.businessDescription}
                onChange={(event) => onBusinessDescriptionChange(event.target.value)}
                placeholder="e.g. clean skincare inspired by Gulf beauty rituals with a premium modern feel"
                maxLength={220}
                className="field-input min-h-24 resize-y"
              />
            </div>

            <div className="grid min-w-0 gap-4 md:grid-cols-2">
              <div className="field-shell w-full min-w-0">
                <FieldLabel required>Country</FieldLabel>
                <FieldHint>Choose the main market you want the brand to feel right for.</FieldHint>
                <label htmlFor={`${generatorId}-country`} className="sr-only">
                  Country
                </label>
                <select
                  id={`${generatorId}-country`}
                  value={brief.country}
                  onChange={(event) => onCountryChange(event.target.value as Country)}
                  aria-required="true"
                  className="field-input w-full"
                >
                  {countries.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-shell w-full min-w-0">
                <FieldLabel required>Language</FieldLabel>
                <FieldHint>Pick the naming language you want to explore first.</FieldHint>
                <label htmlFor={`${generatorId}-language`} className="sr-only">
                  Language
                </label>
                <select
                  id={`${generatorId}-language`}
                  value={brief.language}
                  onChange={(event) => onLanguageChange(event.target.value as Language)}
                  aria-required="true"
                  className="field-input w-full"
                >
                  {languages.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[1.6rem] border border-[var(--border)] bg-white/64 p-5 sm:p-6">
          <SectionIntro
            eyebrow="Step 2"
            title="Brand preferences"
            description="Shape the personality of the name so the generator understands how polished, expressive, or descriptive it should feel."
          />

          <div className="grid min-w-0 gap-4">
            <div className="grid min-w-0 gap-4 md:grid-cols-2">
              <div className="field-shell w-full min-w-0">
                <FieldLabel required>Tone</FieldLabel>
                <FieldHint>How should the name feel at first impression?</FieldHint>
                <label htmlFor={`${generatorId}-tone`} className="sr-only">
                  Tone
                </label>
                <select
                  id={`${generatorId}-tone`}
                  value={brief.tone}
                  onChange={(event) => onToneChange(event.target.value as Tone)}
                  aria-required="true"
                  className="field-input w-full"
                >
                  {tones.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-shell w-full min-w-0">
                <FieldLabel required>Style</FieldLabel>
                <FieldHint>Choose the type of structure you want to explore.</FieldHint>
                <label htmlFor={`${generatorId}-style`} className="sr-only">
                  Style
                </label>
                <select
                  id={`${generatorId}-style`}
                  value={brief.style}
                  onChange={(event) => onStyleChange(event.target.value as Style)}
                  aria-required="true"
                  className="field-input w-full"
                >
                  {styles.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field-shell w-full min-w-0">
              <FieldLabel>Target audience</FieldLabel>
              <FieldHint>Optional, but helpful if the brand needs to speak to a very specific customer.</FieldHint>
              <label htmlFor={`${generatorId}-target-audience`} className="sr-only">
                Target audience
              </label>
              <select
                id={`${generatorId}-target-audience`}
                value={brief.targetAudience}
                onChange={(event) => onTargetAudienceChange(event.target.value as TargetAudience)}
                className="field-input w-full"
              >
                {targetAudiences.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-[1.6rem] border border-[var(--border)] bg-[var(--accent-soft)]/35 p-5 sm:p-6">
          <SectionIntro
            eyebrow="Step 3"
            title="Optional refinements"
            description="These are optional. Use them only if they help. A few good cues are better than trying to fill every field."
          />
          <div className="mb-4 flex flex-wrap gap-2">
            <FormSignal>Leave blank if unsure</FormSignal>
            <FormSignal>Best with 1 to 3 cues</FormSignal>
          </div>

          <div className="grid min-w-0 gap-4 lg:grid-cols-2">
            <div className="field-shell w-full min-w-0">
              <FieldLabel>Keywords</FieldLabel>
              <FieldHint>Up to 3 comma-separated words you would like the generator to loosely draw from.</FieldHint>
              <label htmlFor={`${generatorId}-keywords`} className="sr-only">
                Keywords
              </label>
              <input
                id={`${generatorId}-keywords`}
                type="text"
                value={brief.keywords.join(", ")}
                onChange={(event) => onKeywordsChange(parseCommaSeparatedList(event.target.value))}
                placeholder="e.g. pearl, glow, harbor"
                autoComplete="off"
                className="field-input w-full"
              />
            </div>

            <div className="field-shell w-full min-w-0">
              <FieldLabel>Avoid words</FieldLabel>
              <FieldHint>Comma-separated words to avoid if you want to steer away from overused language.</FieldHint>
              <label htmlFor={`${generatorId}-avoid-words`} className="sr-only">
                Avoid words
              </label>
              <input
                id={`${generatorId}-avoid-words`}
                type="text"
                value={brief.avoidWords.join(", ")}
                onChange={(event) => onAvoidWordsChange(parseCommaSeparatedList(event.target.value))}
                placeholder="e.g. global, group, solutions"
                autoComplete="off"
                className="field-input w-full"
              />
            </div>
          </div>
        </div>

        <div className="rounded-[1.6rem] border border-[var(--border)] bg-white/78 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[var(--foreground)]">
                Ready when you are
              </p>
              <p className="mt-1 max-w-xl text-sm leading-6 text-[var(--foreground-soft)]">
                You only need the core brief to begin. Optional refinements help,
                but they are not required for strong results.
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              className="button-primary h-12 min-w-52 px-6"
            >
              {isLoading ? "Generating..." : "Generate brand-ready names"}
            </button>
          </div>
        </div>

        <div
          id={`${generatorId}-status`}
          className="rounded-[1.25rem] border border-[rgba(16,26,34,0.08)] bg-white/66 px-4 py-3 text-sm text-[var(--foreground-muted)]"
          role="status"
          aria-live="polite"
        >
          {helperText}
        </div>
      </form>
    </section>
  );
}
