import Link from "next/link";

export function EmptyState({
  title,
  message,
  href,
  linkLabel,
}: {
  title: string;
  message: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center border-y border-paper/15 px-6 py-16 text-center">
      <span aria-hidden="true" className="font-display text-5xl text-paper/20">
        00
      </span>
      <p className="mono-label mt-4 text-[10px] tracking-[0.2em] text-paper/60">{title}</p>
      <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-paper/60">{message}</p>
      {href && linkLabel && (
        <Link href={href} className="mono-label mt-6 text-[10px] tracking-[0.15em] text-signal hover:text-paper">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
