import Image from "next/image";
import { AnimatedHeading, ContactCard, PauseOffscreen } from "@/components/site/hero-client";

export interface HeroSlide {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
  index: string;
  label: string;
}

const services = [
  "Photography", "Videography", "Editing", "Graphic Design", "Brand & Visual Identity",
  "Creative Direction", "Art Direction", "Scripting", "Multimedia Production",
  "Digital Marketing", "Social Media Management", "Illustration", "Web Design",
  "Motion Graphics", "Directing",
];

/* Hero animations in CSS. They pause when the hero is off screen. */
const CSS = `
.marquee{animation:marquee 60s linear infinite}
.group:hover .marquee{animation-play-state:paused}
.amb-float{animation:amb-float 7s ease-in-out infinite}
.amb-scan{animation:amb-scan 7s linear infinite}
@keyframes amb-scan{from{transform:translateY(-15%)}to{transform:translateY(100%)}}
.type-char{opacity:0;animation:type-in 0s forwards}
section[data-paused] .amb{animation-play-state:paused}
@keyframes marquee{to{transform:translateX(-50%)}}
@keyframes amb-float{25%{transform:translateY(-14px) rotate(.6deg)}75%{transform:translateY(14px) rotate(-.6deg)}}
@keyframes type-in{to{opacity:1}}
@media (prefers-reduced-motion:reduce){.marquee,.amb{animation:none}.amb-scan{display:none}.type-char{opacity:1;animation:none}}
`;

function TypedText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text, (char, i) => (
          <span key={i} className="type-char" style={{ animationDelay: `${i * 40}ms` }}>
            {char}
          </span>
        ))}
      </span>
    </>
  );
}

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
      <div className="amb marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex">
            {services.map((service) => (
              <li key={service} className="flex items-center gap-7 whitespace-nowrap py-3.5 pr-7 text-sm font-medium">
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

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      id="home"
      className="band-ink relative isolate min-h-[900px] overflow-hidden px-gutter pb-16 pt-16 text-paper md:min-h-[850px] lg:min-h-[100svh] lg:pb-20 lg:pt-12 2xl:pt-16"
    >
      <style>{CSS}</style>
      <PauseOffscreen />

      {/* Background atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[calc(35%-150px)] top-[calc(20%-150px)] h-[720px] w-[720px] bg-[radial-gradient(closest-side,rgba(242,140,40,0.14),transparent)]" />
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
            <div className="absolute left-1/2 top-[25%] h-[220px] w-[220px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(242,140,40,0.18),transparent)] md:h-[300px] md:w-[300px] lg:left-[25%] lg:translate-x-0" />
            <div className="amb amb-float relative h-full w-[85%] max-w-[410px] translate-x-5 overflow-hidden md:w-[68%] md:translate-x-4 lg:translate-x-0 xl:w-[min(76%,520px)] xl:max-w-[520px] 2xl:w-[min(80%,600px)] 2xl:max-w-[600px]">
              <Image
                src="https://res.cloudinary.com/lbs3zryh/image/upload/q_auto/f_auto/v1793447549/mufxsa.png"
                alt="Victor Oginga: MUFASA®"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1536px) 600px, (min-width: 1280px) 520px, (min-width: 1024px) 410px, 85vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Name and introduction */}
          <div className="relative z-30 mt-[330px] text-center md:mt-[370px] lg:mt-[390px] lg:text-left xl:mt-auto xl:pt-[390px] 2xl:pt-[430px]">
            <div className="lg:w-fit">
              <h1 className="mx-auto max-w-[1200px] font-display text-[clamp(3.1rem,8.2vw,8.8rem)] uppercase leading-[0.82] tracking-[-0.045em] text-paper lg:mx-0 xl:text-[clamp(5rem,7vw,9.5rem)] 2xl:text-[clamp(6rem,6.8vw,10.5rem)]">
                <span className="lg:whitespace-nowrap">HI, I’M VICTOR</span>{" "}
                <br className="hidden lg:block" />
                <AnimatedHeading as="span" className="inline-flex text-[#FD802E]">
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
                href="#work"
                className="group inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-signal px-4 py-3 mono-label text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(242,140,40,0.22)] sm:gap-5 sm:px-6"
              >
                EXPLORE WORK
                <span aria-hidden="true" className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 shrink-0 items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-3 mono-label text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_30px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-signal/50 hover:bg-white/[0.09] hover:text-signal sm:px-6"
              >
                START A PROJECT
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: contact card */}
        <div className="relative z-30 flex items-center justify-center xl:justify-end">
          <ContactCard />
        </div>
      </div>

      <ServicesMarquee />
    </section>
  );
}