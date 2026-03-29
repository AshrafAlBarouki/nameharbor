import type { NameIdea } from "@/src/lib/generator";
import { getResultActionLinks, type ResultActionKey } from "@/src/lib/outbound-links";
import { trackEvent } from "@/src/lib/tracking";

type ResultCardProps = {
  idea: NameIdea;
  isSaved: boolean;
  nameFeedback?: string;
  domainFeedback?: string;
  onCopyName: (idea: NameIdea) => void;
  onCopyDomain: (idea: NameIdea) => void;
  onToggleSave: (idea: NameIdea) => void;
};

export function ResultCard({
  idea,
  isSaved,
  nameFeedback,
  domainFeedback,
  onCopyName,
  onCopyDomain,
  onToggleSave,
}: ResultCardProps) {
  const cardFeedback = nameFeedback || domainFeedback;
  const actionLinks = getResultActionLinks(idea.domainVersion);

  function handleActionClick(action: ResultActionKey) {
    trackEvent(action, {
      name: idea.name,
      domainVersion: idea.domainVersion,
    });
  }

  return (
    <article className="surface-card-strong flex h-full flex-col rounded-[2rem] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Name direction
          </p>
          <h3 className="mt-2 text-[1.65rem] font-semibold tracking-tight text-[var(--foreground)]">
            {idea.name}
          </h3>
          <p className="mt-2 text-sm font-medium leading-6 text-[var(--foreground-soft)]">
            {idea.tagline}
          </p>
        </div>
        <span className="rounded-full border border-[rgba(199,167,107,0.35)] bg-[rgba(231,216,189,0.34)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          AI result
        </span>
      </div>

      <p className="mt-5 text-sm leading-7 text-[var(--foreground-soft)]">{idea.reason}</p>

      <div className="mt-6 grid gap-3 rounded-[1.5rem] border border-[rgba(16,26,34,0.08)] bg-[rgba(246,242,234,0.76)] p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
            Domain version
          </p>
          <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">
            {idea.domainVersion}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
            Suggested domains
          </p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Suggested domains for ${idea.name}`}>
            {idea.suggestedDomains.map((domain) => (
              <li
                key={domain}
                className="break-all rounded-full border border-[rgba(16,26,34,0.08)] bg-white px-3 py-1.5 text-sm text-[var(--foreground-soft)]"
              >
                {domain}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 grid gap-4 rounded-[1.5rem] border border-[rgba(16,26,34,0.08)] bg-white/80 p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
            Brand direction
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--foreground-soft)]">
            {idea.brandDirection}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
            Logo direction
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--foreground-soft)]">
            {idea.logoDirection}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-[1.5rem] border border-[rgba(16,26,34,0.08)] bg-[rgba(252,250,246,0.88)] p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
          Helpful next steps
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {actionLinks.map((action) => (
            <a
              key={action.key}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              onClick={() => handleActionClick(action.key)}
              aria-label={`${action.label} for ${idea.name}`}
              className="button-secondary w-full"
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onCopyName(idea)} className="button-secondary">
            Copy name
          </button>
          <button type="button" onClick={() => onCopyDomain(idea)} className="button-secondary">
            Copy domain
          </button>
          <button
            type="button"
            onClick={() => onToggleSave(idea)}
            aria-pressed={isSaved}
            className={
              isSaved
                ? "inline-flex items-center justify-center rounded-full border border-[rgba(199,167,107,0.4)] bg-[rgba(231,216,189,0.42)] px-4 py-2.5 text-sm font-semibold text-[var(--primary)] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--highlight)]"
                : "button-secondary"
            }
          >
            {isSaved ? "Saved" : "Save"}
          </button>
        </div>

        <p
          className="mt-3 min-h-5 text-sm font-medium text-[var(--accent)]"
          role="status"
          aria-live="polite"
        >
          {cardFeedback}
        </p>
      </div>
    </article>
  );
}
