import type { ReactNode } from "react";

/** Page wrapper: same background and text colour as the photography archive. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main id="main" className="min-h-screen bg-[#080808] text-[#ECE7DC]">
      {children}
    </main>
  );
}

/** Petrol-blue animated hero, copied from the photography archive. */
export function PageHero({
  title,
  countLabel,
  description,
  crumbs,
}: {
  title: string;
  countLabel?: string;
  description?: string;
  crumbs?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#233D4C]">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(242,140,40,0.18),transparent_65%)]" />
        <div className="absolute -top-32 left-[15%] h-64 w-64 rounded-full bg-[#F28C28]/20 blur-[100px] animate-[float_9s_ease-in-out_infinite] motion-reduce:animate-none" />
        <div className="absolute -bottom-40 right-[10%] h-72 w-72 rounded-full bg-[#F28C28]/10 blur-[110px] animate-[float_12s_ease-in-out_infinite_reverse] motion-reduce:animate-none" />
        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(236,231,220,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(236,231,220,0.2)_1px,transparent_1px)] bg-[size:55px_55px]" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-gutter pb-12 pt-12 md:pb-16 md:pt-20">
        <header className="text-center">
          {crumbs && <div className="mb-8 flex justify-center">{crumbs}</div>}

          <h1 className="font-display text-5xl leading-none tracking-tight text-[#ECE7DC] sm:text-6xl md:text-7xl">
            {title}
            <span className="text-[#F28C28]">.</span>
          </h1>

          {countLabel && (
            <div className="mt-5 flex items-center justify-center gap-3">
              <span className="h-px w-7 bg-[#F28C28]" />
              <span className="mono-label text-[9px] text-[#ECE7DC]/55">{countLabel}</span>
              <span className="h-px w-7 bg-[#F28C28]" />
            </div>
          )}

          {description && (
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#ECE7DC]/55">{description}</p>
          )}
        </header>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#F28C28]/60 to-transparent" />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(35px, 25px, 0) scale(1.15); }
        }
      `}</style>
    </section>
  );
}

/** Content section with the "Explore by ..." bar used on the photography archive. */
export function PageSection({
  label,
  count,
  children,
}: {
  label: string;
  count?: string;
  children: ReactNode;
}) {
  return (
    <section className="px-gutter pb-28 pt-8 md:pt-10">
      <div className="mb-8 flex items-center justify-between border-b border-[#ECE7DC]/10 pb-4">
        <p className="mono-label text-[#F28C28]">{label}</p>
        {count && <span className="mono-label text-[#ECE7DC]/35">{count}</span>}
      </div>
      {children}
    </section>
  );
}
