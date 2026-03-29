"use client";

import {
  type Dispatch,
  type FormEvent,
  type ReactNode,
  type SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { GeneratorFormCard } from "@/components/generator-form-card";
import { ResultsSection } from "@/components/results-section";
import {
  generateNames,
  type GeneratorResponse,
  type NameIdea,
  type NamingBrief,
} from "@/src/lib/generator";
import { trackEvent } from "@/src/lib/tracking";

type CopyState = Record<string, string>;
type SavedState = Record<string, boolean>;

type NameGeneratorProps = {
  variant?: "split" | "stacked";
  hero?: ReactNode;
  introLabel?: string;
  introTitle?: string;
  introDescription?: string;
  resultsLabel?: string;
  resultsTitle?: string;
  resultsDescription?: string;
  generatorId?: string;
  resultsId?: string;
};

const initialBrief: NamingBrief = {
  businessType: "",
  country: "UAE",
  language: "Bilingual",
  tone: "Modern",
  style: "Brandable",
  businessDescription: "",
  keywords: [],
  avoidWords: [],
  targetAudience: "General consumers",
};

function sleep(milliseconds: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function getFeedbackKey(name: string, target: "name" | "domain") {
  return `${name}:${target}`;
}

function updateBriefField<Key extends keyof NamingBrief>(
  setBrief: Dispatch<SetStateAction<NamingBrief>>,
  key: Key,
  value: NamingBrief[Key],
) {
  setBrief((currentBrief) => ({ ...currentBrief, [key]: value }));
}

export function NameGenerator({
  variant = "stacked",
  hero,
  introLabel = "Name Generator",
  introTitle = "Generate business names that are ready to become brands",
  introDescription = "Start with a stronger naming brief and review domain-aware name ideas with taglines, brand positioning, and visual direction built in.",
  resultsLabel = "Generated results",
  resultsTitle = "Brand-ready naming directions shaped by your brief",
  resultsDescription = "Fill in the brief and generate naming directions to see tailored results.",
  generatorId = "generator",
  resultsId = "generated-results",
}: NameGeneratorProps) {
  const [brief, setBrief] = useState<NamingBrief>(initialBrief);
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<GeneratorResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedIdeas, setSavedIdeas] = useState<SavedState>({});
  const [copyState, setCopyState] = useState<CopyState>({});
  const resultsRef = useRef<HTMLElement | null>(null);
  const isMountedRef = useRef(true);
  const generationRequestRef = useRef(0);
  const feedbackTimeoutsRef = useRef<Record<string, number>>({});

  function clearFeedbackTimeouts() {
    Object.values(feedbackTimeoutsRef.current).forEach((timeout) => {
      window.clearTimeout(timeout);
    });
    feedbackTimeoutsRef.current = {};
  }

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      clearFeedbackTimeouts();
    };
  }, []);

  function scrollToResults() {
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function setTemporaryFeedback(key: string, message: string) {
    const currentTimeout = feedbackTimeoutsRef.current[key];
    if (currentTimeout) {
      window.clearTimeout(currentTimeout);
    }

    setCopyState((currentState) => ({ ...currentState, [key]: message }));
    feedbackTimeoutsRef.current[key] = window.setTimeout(() => {
      setCopyState((currentState) => {
        const nextState = { ...currentState };
        delete nextState[key];
        return nextState;
      });
    }, 1800);
  }

  async function copyToClipboard(
    value: string,
    key: string,
    successMessage: string,
  ) {
    if (!navigator.clipboard?.writeText) {
      setTemporaryFeedback(key, "Clipboard unavailable");
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setTemporaryFeedback(key, successMessage);
    } catch {
      setTemporaryFeedback(key, "Copy failed");
    }
  }

  async function generateIdeas(nextBrief: NamingBrief) {
    const requestId = generationRequestRef.current + 1;
    generationRequestRef.current = requestId;
    setIsLoading(true);
    setErrorMessage(null);
    clearFeedbackTimeouts();
    setCopyState({});
    await sleep(1000);

    let nextResponse: GeneratorResponse;

    try {
      nextResponse = await generateNames(nextBrief);
    } catch (error) {
      if (!isMountedRef.current || generationRequestRef.current !== requestId) {
        return;
      }

      setIsLoading(false);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to generate names right now.",
      );
      scrollToResults();
      return;
    }

    if (!isMountedRef.current || generationRequestRef.current !== requestId) {
      return;
    }

    setResponse(nextResponse);
    setSavedIdeas((currentState) => {
      const nextState: SavedState = {};
      nextResponse.ideas.forEach((idea) => {
        if (currentState[idea.name]) {
          nextState[idea.name] = true;
        }
      });
      return nextState;
    });
    setIsLoading(false);
    scrollToResults();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackEvent("generate", {
      businessType: brief.businessType,
      country: brief.country,
      language: brief.language,
      tone: brief.tone,
      style: brief.style,
    });
    await generateIdeas(brief);
  }

  async function handleRegenerateIdeas() {
    if (!response || isLoading) {
      return;
    }

    trackEvent("regenerate", {
      businessType: response.brief.businessType,
      country: response.brief.country,
    });
    await generateIdeas(response.brief);
  }

  function handleClearResults() {
    trackEvent("clear", {
      hadResults: Boolean(response?.ideas.length),
      savedCount: Object.values(savedIdeas).filter(Boolean).length,
    });
    generationRequestRef.current += 1;
    clearFeedbackTimeouts();
    setIsLoading(false);
    setResponse(null);
    setErrorMessage(null);
    setSavedIdeas({});
    setCopyState({});
  }

  function handleToggleSave(idea: NameIdea) {
    const nextSavedState = !savedIdeas[idea.name];
    trackEvent("save", {
      name: idea.name,
      saved: nextSavedState,
    });
    setSavedIdeas((currentState) => ({
      ...currentState,
      [idea.name]: !currentState[idea.name],
    }));
  }

  function handleCopyName(idea: NameIdea) {
    trackEvent("copy_name", {
      name: idea.name,
      domainVersion: idea.domainVersion,
    });
    void copyToClipboard(
      idea.name,
      getFeedbackKey(idea.name, "name"),
      "Copied",
    );
  }

  function handleCopyDomain(idea: NameIdea) {
    trackEvent("copy_domain", {
      name: idea.name,
      domain: idea.suggestedDomains[0] ?? `${idea.domainVersion}.com`,
    });
    void copyToClipboard(
      idea.suggestedDomains[0] ?? `${idea.domainVersion}.com`,
      getFeedbackKey(idea.name, "domain"),
      "Copied",
    );
  }

  const helperText = isLoading
    ? "Generating tailored name directions..."
    : response
      ? "Fresh naming ideas are ready below."
      : "Start with the 5 required fields. Optional details help, but they are not required.";

  return (
    <>
      {variant === "split" && hero ? (
        <section className="border-b border-[rgba(16,26,34,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(247,244,238,0.96)_100%)]">
          <div className="section-shell flex flex-col gap-10 py-14 lg:flex-row lg:items-start lg:justify-between lg:gap-14 lg:py-20">
            <div className="max-w-2xl lg:max-w-3xl lg:pt-4">{hero}</div>
            <GeneratorFormCard
              compact
              generatorId={generatorId}
              brief={brief}
              isLoading={isLoading}
              helperText={helperText}
              headingLabel="Generator brief"
              headingTitle="Build a stronger naming brief"
              headingDescription="Guide the AI with a clearer business context, optional keywords, and audience cues so the generated names feel more launch-ready."
              onSubmit={handleSubmit}
              onBusinessTypeChange={(businessType) => updateBriefField(setBrief, "businessType", businessType)}
              onCountryChange={(country) => updateBriefField(setBrief, "country", country)}
              onLanguageChange={(language) => updateBriefField(setBrief, "language", language)}
              onToneChange={(tone) => updateBriefField(setBrief, "tone", tone)}
              onStyleChange={(style) => updateBriefField(setBrief, "style", style)}
              onBusinessDescriptionChange={(businessDescription) => updateBriefField(setBrief, "businessDescription", businessDescription)}
              onKeywordsChange={(keywords) => updateBriefField(setBrief, "keywords", keywords)}
              onAvoidWordsChange={(avoidWords) => updateBriefField(setBrief, "avoidWords", avoidWords)}
              onTargetAudienceChange={(targetAudience) => updateBriefField(setBrief, "targetAudience", targetAudience)}
            />
          </div>
        </section>
      ) : (
        <section className="border-b border-[rgba(16,26,34,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(247,244,238,0.96)_100%)]">
          <div className="section-shell py-14 lg:py-18">
            <div className="max-w-3xl">
              <span className="section-kicker">{introLabel}</span>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04]">
                {introTitle}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
                {introDescription}
              </p>
            </div>

            <GeneratorFormCard
              generatorId={generatorId}
              brief={brief}
              isLoading={isLoading}
              helperText={helperText}
              headingLabel="Generator brief"
              headingTitle="Shape a clearer brand direction"
              headingDescription="Set the market, style, audience, and optional constraints so the AI can return cleaner names and more useful brand context."
              onSubmit={handleSubmit}
              onBusinessTypeChange={(businessType) => updateBriefField(setBrief, "businessType", businessType)}
              onCountryChange={(country) => updateBriefField(setBrief, "country", country)}
              onLanguageChange={(language) => updateBriefField(setBrief, "language", language)}
              onToneChange={(tone) => updateBriefField(setBrief, "tone", tone)}
              onStyleChange={(style) => updateBriefField(setBrief, "style", style)}
              onBusinessDescriptionChange={(businessDescription) => updateBriefField(setBrief, "businessDescription", businessDescription)}
              onKeywordsChange={(keywords) => updateBriefField(setBrief, "keywords", keywords)}
              onAvoidWordsChange={(avoidWords) => updateBriefField(setBrief, "avoidWords", avoidWords)}
              onTargetAudienceChange={(targetAudience) => updateBriefField(setBrief, "targetAudience", targetAudience)}
            />
          </div>
        </section>
      )}

      <ResultsSection
        resultsId={resultsId}
        resultsLabel={resultsLabel}
        resultsTitle={resultsTitle}
        resultsDescription={resultsDescription}
        isLoading={isLoading}
        response={response}
        errorMessage={errorMessage ?? undefined}
        savedIdeas={savedIdeas}
        copyState={copyState}
        onRegenerateIdeas={() => void handleRegenerateIdeas()}
        onClearResults={handleClearResults}
        onCopyName={handleCopyName}
        onCopyDomain={handleCopyDomain}
        onToggleSave={handleToggleSave}
        getFeedbackKey={getFeedbackKey}
        resultsRef={resultsRef}
      />
    </>
  );
}
