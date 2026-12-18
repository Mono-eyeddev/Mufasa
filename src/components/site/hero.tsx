
"use client";

import { AnimatedHeading } from "@/components/site/animated-heading";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";

export interface HeroSlide {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
  index: string;
  label: string;
}

const spring = { stiffness: 180, damping: 22, mass: 0.7 };

const services = [
  "Photography",
  "Videography",
  "Editing",
  "Graphic Design",
  "Brand & Visual Identity",
  "Creative Direction",
  "Art Direction",
  "Scripting",
  "Multimedia Production",
  "Digital Marketing",
  "Social Media Management",
  "Illustration",
  "Web Design",
  "Motion Graphics",
  "Directing",
];

function CameraIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-[#080808]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

function ServicesMarquee() {
  return (
    <div className="group relative left-1/2 z-20 -mb-16 mt-12 w-screen -translate-x-1/2 overflow-hidden bg-[#F28C28] text-[#080808] motion-reduce:overflow-x-auto lg:-mb-20">
      <style>{`
        @keyframes services-marquee {
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <div className="flex w-max animate-[services-marquee_60s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex">
            {services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-7 whitespace-nowrap py-3.5 pr-7 text-sm font-medium"
              >
                {service}
                <CameraIcon />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function TypedText({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(text.length);
      return;
    }

    setCount(0);

    const timer = setInterval(() => {
      setCount((current) => Math.min(current + 1, text.length));
    }, 40);

    return () => clearInterval(timer);
  }, [reduce, text]);

  return (
    <>
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {text.slice(0, count)}

        <span className="-mr-[2px] inline-block h-[1em] w-[2px] animate-pulse bg-[#F28C28] align-middle motion-reduce:hidden" />

        <span className="invisible">{text.slice(count)}</span>
      </span>
    </>
  );
}

function InteractiveContactCard() {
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
        style={{
          rotateX: reduce ? 0 : rotateX,
          rotateY: reduce ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group/card relative w-full rounded-[4px] border border-white/[0.12] p-8 text-[#ECE7DC] shadow-[0_30px_100px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#F28C28]/40 md:p-12 xl:min-h-[540px] xl:p-14 2xl:min-h-[600px] 2xl:p-16"
      >
        {/* Glass, glare and scan line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[4px] bg-[#080808]/80 backdrop-blur-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-white/[0.015]" />

          <div
            className="absolute inset-0 opacity-70 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{
              background:
                "radial-gradient(circle at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(242,140,40,0.18), transparent 48%)",
            }}
          />

          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F28C28]/[0.08] blur-[90px]" />

          {!reduce && (
            <motion.div
              animate={{ y: ["-100%", "700%"] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#F28C28]/[0.06] to-transparent"
            />
          )}
        </div>

        {/* Corner brackets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3"
        >
          <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[#F28C28]/50" />
          <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[#F28C28]/50" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#F28C28]/50" />
          <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#F28C28]/50" />
        </div>

        {/* Card content */}
        <div
          className="relative z-10"
          style={{ transform: "translateZ(35px)" }}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="mono-label text-[#ECE7DC]/50">OGINGA MUFASA®</p>
            <span className="mono-label text-[#F28C28]">PORTFOLIO</span>
          </div>

          <div className="@container mt-10 xl:mt-12">
           <h2 className="font-display text-[clamp(2.4rem,5.8cqi,3.8rem)] uppercase leading-[0.98] tracking-[-0.035em] xl:text-[clamp(2.8rem,5.2cqi,4.2rem)] 2xl:text-[clamp(3rem,4.8cqi,4.5rem)]">
              <span className="block">Making</span>
              <span className="block">Visuals,</span>
              <span className="block whitespace-nowrap">Shaping Stories</span>

              <span className="serif-accent block font-normal italic text-[#F28C28]">
                &amp; moving people.
              </span>
            </h2>
          </div>

          <div className="my-10 h-px w-full bg-gradient-to-r from-[#F28C28]/40 via-white/15 to-transparent" />

          <div className="pb-12">
            <p className="mono-label text-[#ECE7DC]/50">
              HAVE A PROJECT IN MIND?
            </p>

            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-3 text-xl font-medium tracking-tight transition-colors duration-300 hover:text-[#F28C28] md:text-2xl"
            >
              Let’s work together
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Circular contact button */}
        <a
          href="#contact"
          aria-label="Let’s discuss a project"
          style={{ transform: "translateZ(55px)" }}
          className="group/cta absolute -bottom-9 right-7 z-20 flex h-[112px] w-[112px] items-center justify-center rounded-full bg-ink text-paper shadow-xl transition-[scale] duration-300 hover:scale-105 md:-right-7 md:h-[130px] md:w-[130px]"
        >
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full animate-spin-slow motion-reduce:animate-none"
            aria-hidden="true"
          >
            <defs>
              <path
                id="mufasa-contact-circle"
                d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
              />
            </defs>

            <text fill="#F28C28" fontSize="9" fontFamily="monospace">
              <textPath
                href="#mufasa-contact-circle"
                textLength="268"
              >
                LET’S DISCUSS • LET’S DISCUSS •
              </textPath>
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

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Introduction"
      id="home"
      className="band-ink relative isolate min-h-[900px] overflow-hidden px-gutter pb-16 pt-16 text-paper md:min-h-[850px] lg:min-h-[100svh] lg:pb-20 lg:pt-12 2xl:pt-16"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }
          }
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[35%] top-[20%] h-[420px] w-[420px] rounded-full bg-[#F28C28] opacity-20 blur-[150px]"
        />

        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-[25%] top-[12%] h-[520px] w-[520px] rounded-full border border-[#F28C28]/20"
        >
          <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#F28C28] shadow-[0_0_25px_#F28C28]" />
        </motion.div>

        <div className="absolute left-[30%] top-[17%] h-[420px] w-[420px] rounded-full border border-paper/10" />

        <motion.div
          animate={reduce ? undefined : { y: [0, -25, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[55%] top-[25%] h-5 w-5 rounded-full border border-[#F28C28]/60"
        />

        <div className="absolute -left-40 top-[25%] h-[420px] w-[420px] rounded-full bg-signal/[0.035] blur-[120px]" />

        <div className="absolute right-[-10%] top-[5%] h-[380px] w-[380px] rounded-full bg-paper/[0.025] blur-[120px]" />
      </div>

      {/* Background typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[13%] z-0 -translate-x-1/2 select-none whitespace-nowrap text-center font-display text-[25vw] leading-none text-paper/[0.045] xl:left-[-2%] xl:top-[12%] xl:translate-x-0 xl:text-[22vw] 2xl:text-[20vw]"
      >
        CREATIVE
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto grid min-h-[790px] w-full max-w-[1920px] grid-cols-1 gap-12 lg:min-h-[calc(100svh-80px)] xl:grid-cols-[minmax(0,1.35fr)_minmax(420px,0.8fr)] xl:items-center xl:gap-12 2xl:min-h-[calc(100svh-100px)] 2xl:gap-20 2xl:px-8">
        {/* LEFT: portrait and introduction */}
        <div className="relative flex min-h-[680px] flex-col justify-start lg:min-h-[720px]">
          {/* Introductory label */}
          <div className="relative z-30 flex items-start justify-between gap-6">
            <div>
              <p className="mono-label flex items-center gap-3 text-signal">
                <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_12px_#F28C28]" />
                MULTIDISCIPLINARY CREATIVE
              </p>

              <p className="mt-3 max-w-[400px] text-sm leading-relaxed text-paper/60">
                <TypedText text="Multi-media production, Photography, Videography, Editing, Graphic Design, Brand and Visual Identity." />
              </p>
            </div>
          </div>

          {/* Portrait */}
          <div className="pointer-events-none absolute inset-x-0 top-[12%] z-10 flex h-[430px] items-center justify-center md:h-[500px] lg:inset-x-[8%] lg:top-[3%] lg:h-[590px] xl:h-[clamp(590px,68vh,760px)] 2xl:h-[clamp(650px,72vh,850px)]">
            <div className="absolute left-1/2 top-[25%] h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-signal/[0.13] blur-[85px] md:h-[300px] md:w-[300px] lg:left-[25%] lg:translate-x-0" />

            <motion.div
              animate={
                reduce
                  ? undefined
                  : {
                      y: [0, -14, 0, 14, 0],
                      rotate: [0, 0.6, 0, -0.6, 0],
                    }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative h-full w-[85%] max-w-[410px] translate-x-5 overflow-hidden md:w-[68%] md:translate-x-4 lg:translate-x-0 xl:w-[min(76%,520px)] xl:max-w-[520px] 2xl:w-[min(80%,600px)] 2xl:max-w-[600px]"
            >
              <Image
                src="https://res.cloudinary.com/lbs3zryh/image/upload/q_auto/f_auto/v1793447549/mufxsa.png"
                alt="Victor Oginga: MUFASA®"
                fill
                priority
                sizes="(min-width: 1536px) 600px, (min-width: 1280px) 520px, (min-width: 1024px) 410px, 85vw"
                className="object-contain object-bottom"
              />
            </motion.div>
          </div>

          {/* Name and introduction */}
          <div className="relative z-30 mt-[330px] text-center md:mt-[370px] lg:mt-[390px] lg:text-left xl:mt-auto xl:pt-[390px] 2xl:pt-[430px]">
            <div className="lg:w-fit">
              <h1 className="mx-auto max-w-[1200px] font-display text-[clamp(3.1rem,8.2vw,8.8rem)] uppercase leading-[0.82] tracking-[-0.045em] text-paper lg:mx-0 xl:text-[clamp(5rem,7vw,9.5rem)] 2xl:text-[clamp(6rem,6.8vw,10.5rem)]">
                <span className="lg:whitespace-nowrap">
                  HI, I’M VICTOR
                </span>{" "}
                <br className="hidden lg:block" />

                <AnimatedHeading
                  as="span"
                  className="inline-flex text-[#FD802E]"
                >
                  OGINGA
                </AnimatedHeading>
                .
              </h1>

              <p className="mt-6 text-base leading-relaxed text-paper/70 md:text-lg lg:w-0 lg:min-w-full xl:max-w-[850px] 2xl:max-w-[950px]">
                A multidisciplinary creative exploring the intersection of
                photography, film, design, and brand communication. I create
                thoughtful visual experiences that capture attention, evoke
                emotion, and leave a lasting impression.
              </p>
            </div>

            {/* Calls to action */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4 lg:justify-start">
              <a
                href="/work"
                className="group inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-signal px-4 py-3 mono-label text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(242,140,40,0.22)] sm:gap-5 sm:px-6"
              >
                EXPLORE WORK

                <span
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-12 shrink-0 items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-3 mono-label text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:border-signal/50 hover:bg-white/[0.09] hover:text-signal sm:px-6"
              >
                START A PROJECT
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: contact card */}
        <div className="relative z-30 flex items-center justify-center xl:justify-end">
          <InteractiveContactCard />
        </div>
      </div>

      {/* Services marquee */}
      <ServicesMarquee />
    </section>
  );
}
