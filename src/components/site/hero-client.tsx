"use client";

/* The parts of the hero that need to run in the browser */
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, type MouseEvent } from "react";

export { AnimatedHeading } from "@/components/site/animated-heading";

/** Pauses the hero's CSS animations while it is off screen. */
export function PauseOffscreen() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}

const spring = { stiffness: 180, damping: 22, mass: 0.7 };

export function ContactCard() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, spring);
  const rotateY = useSpring(rawY, spring);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rawX.set((0.5 - y) * 12);
    rawY.set((x - 0.5) * 16);
    event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    rawX.set(0);
    rawY.set(0);
    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "50%");
  };

  return (
    <div className="relative w-full max-w-[490px] [perspective:1200px] xl:max-w-[560px] 2xl:max-w-[620px]">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
        className="group/card relative w-full rounded-[4px] border border-white/[0.12] p-8 text-[#ECE7DC] shadow-[0_30px_100px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#F28C28]/40 md:p-12 xl:min-h-[540px] xl:p-14 2xl:min-h-[600px] 2xl:p-16"
      >
        {/* Glass and glare */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[4px] bg-[#080808]/90">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-white/[0.015]" />
          <div
            className="absolute inset-0 opacity-70 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{ background: "radial-gradient(circle at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(242,140,40,0.18), transparent 48%)" }}
          />
          <div className="absolute -right-16 -top-16 h-64 w-64 bg-[radial-gradient(closest-side,rgba(242,140,40,0.12),transparent)]" />
        </div>

        {/* Corner brackets */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-3">
          <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[#F28C28]/50" />
          <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[#F28C28]/50" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#F28C28]/50" />
          <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#F28C28]/50" />
        </div>

        {/* Card content */}
        <div className="relative z-10" style={{ transform: "translateZ(35px)" }}>
          <div className="flex items-center justify-between gap-4">
            <p className="mono-label text-[#ECE7DC]/50">OGINGA MUFASA®</p>
            <span className="mono-label text-[#F28C28]">PORTFOLIO</span>
          </div>

          <div className="@container mt-10 xl:mt-12">
            <h2 className="font-display text-[clamp(2.4rem,5.8cqi,3.8rem)] uppercase leading-[0.98] tracking-[-0.035em] xl:text-[clamp(2.8rem,5.2cqi,4.2rem)] 2xl:text-[clamp(3rem,4.8cqi,4.5rem)]">
              <span className="block">Making</span>
              <span className="block">Visuals,</span>
              <span className="block whitespace-nowrap">Shaping Stories</span>
              <span className="serif-accent block font-normal italic text-[#F28C28]">&amp; moving people.</span>
            </h2>
          </div>

          <div className="my-10 h-px w-full bg-gradient-to-r from-[#F28C28]/40 via-white/15 to-transparent" />

          <div className="pb-12">
            <p className="mono-label text-[#ECE7DC]/50">HAVE A PROJECT IN MIND?</p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-3 text-xl font-medium tracking-tight transition-colors duration-300 hover:text-[#F28C28] md:text-2xl"
            >
              Let’s work together
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Circular contact button: the text stays, but no longer spins */}
        <a
          href="#contact"
          aria-label="Let’s discuss a project"
          style={{ transform: "translateZ(55px)" }}
          className="group/cta absolute -bottom-9 right-7 z-20 flex h-[112px] w-[112px] items-center justify-center rounded-full bg-ink text-paper shadow-xl transition-[scale] duration-300 hover:scale-105 md:-right-7 md:h-[130px] md:w-[130px]"
        >
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <path id="mufasa-contact-circle" d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0" />
            </defs>
            <text fill="#F28C28" fontSize="9" fontFamily="monospace">
              <textPath href="#mufasa-contact-circle" textLength="268">LET’S DISCUSS • LET’S DISCUSS •</textPath>
            </text>
          </svg>
          <span
            aria-hidden="true"
            className="text-4xl text-[#F28C28] transition-transform duration-300 group-hover/cta:-translate-y-1 group-hover/cta:translate-x-1"
          >
            ↗
          </span>
        </a>
      </motion.div>
    </div>
  );
}