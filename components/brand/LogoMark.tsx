import Link from "next/link";
import { brand } from "@/src/lib/brand";

type LogoMarkProps = {
  linked?: boolean;
  className?: string;
  title?: string;
};

function MarkSvg({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "h-10 w-10"}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path d="M22 18V46" stroke="#18222D" strokeWidth="4.25" strokeLinecap="round" />
      <path d="M42 18V46" stroke="#18222D" strokeWidth="4.25" strokeLinecap="round" />
      <path d="M18 22H46" stroke="#3E6B6F" strokeWidth="3.25" strokeLinecap="round" />
      <path
        d="M18 40C22.8333 35.8333 27.5 33.75 32 33.75C36.5 33.75 41.1667 35.8333 46 40"
        stroke="#18222D"
        strokeWidth="3.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LogoMark({ linked = false, className, title }: LogoMarkProps) {
  if (!linked) {
    return <MarkSvg className={className} title={title} />;
  }

  return (
    <Link href="/" aria-label={`${brand.name} home`} className="inline-flex items-center">
      <MarkSvg className={className} title={title} />
      <span className="sr-only">{brand.name}</span>
    </Link>
  );
}
