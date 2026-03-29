import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { brand } from "@/src/lib/brand";

type LogoProps = {
  linked?: boolean;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
};

function LogoContent({
  className,
  markClassName,
  wordmarkClassName,
}: Omit<LogoProps, "linked">) {
  return (
    <span className={className ?? "inline-flex items-center gap-3"}>
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(24,34,45,0.08)] bg-white/78 shadow-[0_10px_24px_rgba(24,34,45,0.06)]">
        <LogoMark className={markClassName ?? "h-7 w-7"} />
      </span>
      <span className={wordmarkClassName ?? "inline-flex flex-col"}>
        <span className="text-base font-semibold tracking-[-0.03em] text-[#18222D]">
          NameHarbor
        </span>
        <span className="max-w-[14rem] text-[10px] leading-4 tracking-[0.03em] text-[#5C6975]">
          {brand.tagline}
        </span>
      </span>
    </span>
  );
}

export function Logo({ linked = false, className, markClassName, wordmarkClassName }: LogoProps) {
  if (!linked) {
    return (
      <LogoContent
        className={className}
        markClassName={markClassName}
        wordmarkClassName={wordmarkClassName}
      />
    );
  }

  return (
    <Link href="/" aria-label={`${brand.name} home`} className="inline-flex items-center">
      <LogoContent
        className={className}
        markClassName={markClassName}
        wordmarkClassName={wordmarkClassName}
      />
    </Link>
  );
}
