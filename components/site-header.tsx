import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const navigation = [
  { href: "/generator", label: "Generator" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/ae-vs-com", label: "Domains" },
  { href: "/#faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(16,26,34,0.08)] bg-[rgba(255,252,248,0.82)] backdrop-blur-xl">
      <div className="section-shell flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Logo linked />
          <Link href="/generator" className="button-primary lg:hidden">
            Start brief
          </Link>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label="Primary"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-[rgba(16,26,34,0.08)] bg-white/76 p-1.5 shadow-[0_12px_26px_rgba(16,26,34,0.045)]"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--foreground-soft)] transition hover:bg-[rgba(62,107,111,0.08)] hover:text-[var(--foreground)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/generator" className="button-primary hidden lg:inline-flex">
            Start naming
          </Link>
        </div>
      </div>
    </header>
  );
}
