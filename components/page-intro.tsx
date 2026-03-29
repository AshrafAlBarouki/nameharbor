type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({
  eyebrow,
  title,
  description,
}: PageIntroProps) {
  return (
    <section className="border-b border-[rgba(16,26,34,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.9)_0%,rgba(247,244,238,0.96)_100%)]">
      <div className="section-shell py-16 lg:py-20">
        <span className="section-kicker">{eyebrow}</span>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--foreground-soft)] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
