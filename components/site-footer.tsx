import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { brand } from "@/src/lib/brand";

const productLinks = [
  { href: "/", label: "Home" },
  { href: "/generator", label: "Generator" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/ae-vs-com", label: ".ae vs .com" },
] as const;

const companyLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
] as const;

export function SiteFooter() {
  return (
    <footer className="section-divider">
      <div className="section-shell py-12 lg:py-16">
        <div className="content-card grid gap-10 lg:grid-cols-[1.25fr_0.8fr_0.8fr]">
          <div className="max-w-lg">
            <span className="section-kicker">NameHarbor</span>
            <div className="mt-4">
              <Logo />
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-[var(--foreground-soft)]">
              {brand.oneLiner}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {brand.pillars.map((pillar) => (
                <span key={pillar.title} className="info-chip">
                  {pillar.title}
                </span>
              ))}
            </div>
          </div>

          <div className="content-card-soft">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--foreground-soft)] transition hover:text-[var(--foreground)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="content-card-soft">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
              Company
            </h2>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--foreground-soft)] transition hover:text-[var(--foreground)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 px-1 text-sm text-[var(--foreground-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{brand.tagline}</p>
          <p>&copy; 2026 {brand.name}</p>
        </div>
      </div>
    </footer>
  );
}
