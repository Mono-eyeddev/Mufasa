
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Reveal } from "./reveal";
import { CropMarks } from "./crop-marks";
import DotField from "./DotField";

import { AnimatedHeading } from "@/components/site/animated-heading";

export function About() {
  return (
    <>
      <style>{`
        .section-line {
          position: relative;
        }

        .section-line::before {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 2px;
          background:
            linear-gradient(
              to bottom,
              transparent,
              #FD802E,
              transparent
            ) 0 0 / 100% 160px repeat-y,
            rgba(253, 128, 46, 0.25);
          animation: line-down 2.4s linear infinite;
        }

        @keyframes line-down {
          to {
            background-position: 0 160px, 0 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .section-line::before {
            animation: none;
            background: #FD802E;
          }
        }
      `}</style>

      {/* =====================================================
          ABOUT SECTION
      ====================================================== */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative isolate band-ink-2 border-t border-paper/10 px-gutter section-y text-paper"
      >
        {/* Interactive background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-75"
        >
          <DotField
           style={{}}
            gradientFrom="#FD802E"
            gradientTo="#ECE7DC"
            dotRadius={1.1}
            dotSpacing={17}
            pattern="grid"
            gradientAngle={135}
            cursorRadius={190}
            bulgeStrength={0.35}
            glowColor="#FD802E"
            glowRadius={125}
            glowIntensity={0.55}
            baseOpacity={0.18}
            sparkle={false}
            waveAmplitude={0}
            speed={1}
            interactive={true}
            holdToZoom={false}
            intro={true}
            opacity={0.75}
            maxDevicePixelRatio={1.5}
          />
        </div>

        <div className="relative z-10">

          {/* =====================================================
              MAIN CONTENT — PORTRAIT + BIOGRAPHY
          ====================================================== */}
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-8">

            {/* LEFT — PORTRAIT */}
            <div className="md:col-span-5 md:self-stretch">
              <div className="relative mx-auto w-full max-w-[460px] md:sticky md:top-28">

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[2px] bg-bone">
                  <Image
                    src="https://res.cloudinary.com/lbs3zryh/image/upload/q_auto/f_auto/v1794558042/about.jpg"
                    alt="Victor Oginga: MUFASA"
                    fill
                    priority
                    sizes="(min-width: 768px) 40vw, 90vw"
                    className="object-cover object-center"
                  />

                  <CropMarks />
                </div>

                <div className="mt-5 flex items-center justify-between border-b border-paper/15 pb-4">
                  <p className="mono-label text-paper/50">
                    ( Victor Oginga: MUFASA® )
                  </p>

                  <span className="mono-label text-[#FD802E]">
                    01 / 01
                  </span>
                </div>

                <p className="mono-label mt-4 text-paper/40">
                  MULTIFACETED CREATIVE · BRAND STRATEGIST · FILMMAKER
                </p>

              </div>
            </div>

            {/* RIGHT — BIOGRAPHY */}
            <div className="min-w-0 md:col-span-7 md:col-start-6">

              {/* MAIN INTRODUCTION */}
              <Reveal>
<h2
  id="about-heading"
  className="about-heading font-display w-full text-5xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl"
>
  <AnimatedHeading as="span" className="inline-flex">
    About
  </AnimatedHeading>{" "}
  <span className="about-heading__text">Me</span>
  <span className="text-signal neon-text">.</span>
</h2>

                <p className="mt-7 text-xl font-medium leading-snug text-paper md:text-2xl">
                  Hi, I&apos;m Oginga Mufasa.
                </p>

                <p className="mt-5 w-full text-lg leading-relaxed text-paper/85 md:text-xl">
                  Multi-disciplinary creative, producer, camera operator,
                  editor and creative director. I make clean, emotional
                  media that feels real, intentional, and built to hold
                  up as a time capsule for future audiences.
                </p>

                <div className="mt-10 w-full space-y-5 section-line pl-6 text-[15px] leading-[1.9] text-paper/70 md:text-[16px]">
                  <p>
                    On paper, I have been a multimedia producer, filmmaker,
                    photographer, videographer, editor, graphic designer,
                    brand and visual strategist, and small business owner,
                    across broadcast, film, music, digital, and live
                    production. In practice, it&apos;s one continuous
                    skill set: development, execution, delivery, and review.
                  </p>

                  <p>
                    I&apos;ve spent more than a decade on sets, stages, and
                    storylines: doc crews, corporate sets, wedding aisles,
                    and small-town events and festivals where music hits
                    all the good spots. I came up as a photographer and
                    visual artist, spent years working across the country,
                    and I&apos;m now based in Nairobi. But it&apos;s safe
                    to say that, as a digital nomad, I go where the work
                    takes me.
                  </p>
                </div>
              </Reveal>

              {/* CREATIVE PHILOSOPHY */}
              <Reveal>
                <div className="mt-16 section-line pl-6">
                  <p className="mono-label text-[#FD802E]">
                    ( How I Think )
                  </p>

                  <h3 className="font-display mt-5 w-full text-3xl leading-[1.1] md:text-4xl">
                    I think beyond the frame.
                  </h3>

                  <div className="mt-6 w-full space-y-5 text-[15px] leading-[1.9] text-paper/70 md:text-[16px]">
                    <p>
                      I approach creativity with a holistic mindset,
                      understanding how every part of a project contributes
                      to the bigger picture. I recognise the practical
                      realities of production, value storytelling as the
                      foundation of lasting creative work, and use data
                      to inform decisions, measure impact, and continuously
                      improve.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* HOW I WORK */}
              <Reveal>
                <div className="mt-16 section-line pl-6">
                  <p className="mono-label text-[#FD802E]">
                    ( How I Work )
                  </p>

                  <h3 className="font-display mt-5 w-full text-3xl leading-[1.1] md:text-4xl">
                    From the first idea to the final frame.
                  </h3>

                  <div className="mt-6 w-full space-y-5 text-[15px] leading-[1.9] text-paper/70 md:text-[16px]">
                    <p>
                      I&apos;ve led a 10-person music video crew, helped
                      build a photo studio, built a human resources
                      company&apos;s entire content system, and delivered
                      work to platforms like Rolling Stone, Spotify,
                      iTunes, and YouTube.
                    </p>

                    <p>
                      My creative interests are gravitating towards musical
                      narratives, brand identity building, and documentary
                      stories: authentic, human-centred explorations of
                      people, culture, and the places that shape them.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* CONTACT CTA */}
              <Reveal>
                <div className="mt-16 section-line pl-6">
                  <p className="mono-label text-paper/45">
                    HAVE SOMETHING IN MIND?
                  </p>

                  <h3 className="font-display mt-5 w-full text-3xl leading-tight md:text-4xl">
                    Let&apos;s make something worth remembering.
                  </h3>

                  <p className="mt-6 w-full text-[15px] leading-[1.9] text-paper/70 md:text-[16px]">
                    I&apos;m always open to meaningful collaborations
                    and production roles where storytelling and
                    craftsmanship take centre stage. Together,
                    let&apos;s create work that speaks softly but
                    stays with people.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-3 border border-[#FD802E] px-6 py-3 text-xs font-medium tracking-[0.15em] text-[#FD802E] transition-all duration-300 hover:bg-[#FD802E] hover:text-[#080808]"
                    >
                      LET&apos;S TALK
                      <span aria-hidden="true">↗</span>
                    </a>

                    <span className="mono-label text-paper/40">
                      OPEN FOR MEANINGFUL COLLABORATIONS
                    </span>
                  </div>
                </div>
              </Reveal>

            </div>
          </div>

          {/* =====================================================
              EXPERIENCE / EDUCATION / EXPERTISE
              FULL-WIDTH INFORMATION CARDS
          ====================================================== */}
          <div className="mt-24 border-t border-paper/15 pt-10 md:mt-32">

            <Reveal>
              <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="mono-label text-[#FD802E]">
                    ( Background & Credentials )
                  </p>

                  <h3 className="font-display mt-4 text-4xl leading-none md:text-5xl lg:text-6xl">
                    The bigger picture
                    <span className="text-signal neon-text">.</span>
                  </h3>
                </div>

                <p className="max-w-sm text-sm leading-relaxed text-paper/55">
                  A look at the experience, education and creative
                  disciplines behind the work.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

              {/* EXPERIENCE */}
              <Reveal>
                <article className="group relative flex h-full flex-col overflow-hidden border border-paper/15 bg-[#233D4C]/30 p-6 transition-all duration-500 hover:border-[#FD802E]/60 hover:bg-[#233D4C]/50 md:min-h-[340px] md:p-7">

                  <div className="flex items-center justify-between">
                    <span className="mono-label text-[#FD802E]">
                      01 / EXPERIENCE
                    </span>

                    <span className="text-sm text-paper/35 transition-colors group-hover:text-[#FD802E]">
                      ↗
                    </span>
                  </div>

                  <div className="mt-10">
                    <p className="font-display text-6xl leading-none tracking-tight text-paper md:text-7xl">
                      10+
                    </p>

                    <h4 className="mt-3 text-lg font-medium text-paper">
                      Years of creative practice
                    </h4>

                    <p className="mt-5 text-sm leading-[1.9] text-paper/65">
                      Over a decade of working across film, photography,
                      broadcast, music, digital media and live productions.
                    </p>

                    <div className="mt-6 border-t border-paper/15 pt-5">
                      <p className="mono-label mb-3 text-paper/40">
                        HIGHLIGHTS
                      </p>

                      <ul className="space-y-2 text-sm leading-relaxed text-paper/75">
                        <li>10-person music video crew leadership</li>
                        <li>Photography studio development</li>
                        <li>Content system development</li>
                        <li>Work featured across major music platforms</li>
                      </ul>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FD802E] transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>

              {/* EDUCATION */}
              <Reveal>
                <article className="group relative flex h-full flex-col overflow-hidden border border-paper/15 bg-[#233D4C]/30 p-6 transition-all duration-500 hover:border-[#FD802E]/60 hover:bg-[#233D4C]/50 md:min-h-[340px] md:p-7">

                  <div className="flex items-center justify-between">
                    <span className="mono-label text-[#FD802E]">
                      02 / EDUCATION
                    </span>

                    <span className="text-sm text-paper/35 transition-colors group-hover:text-[#FD802E]">
                      ↗
                    </span>
                  </div>

                  <h4 className="font-display mt-10 text-3xl leading-tight text-paper">
                    Learning & Development
                  </h4>

                  <div className="mt-6 space-y-5">

                    <div className="border-b border-paper/10 pb-4">
                      <p className="text-sm font-medium text-paper">
                        BSc in Microbiology
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-paper/50">
                        University of Nairobi
                      </p>
                    </div>

                    <div className="border-b border-paper/10 pb-4">
                      <p className="text-sm font-medium text-paper">
                        Certificate in Film Production
                      </p>
                      <p className="mt-1 text-xs text-paper/50">
                        Filamujuani Academy
                      </p>
                    </div>

                    <div className="border-b border-paper/10 pb-4">
                      <p className="text-sm font-medium text-paper">
                        Certificate in Film Production
                      </p>
                      <p className="mt-1 text-xs text-paper/50">
                        Tunapanda Institute
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-paper">
                        Certificate in Digital Marketing
                      </p>
                      <p className="mt-1 text-xs text-paper/50">
                        Digital Opportunity Trust
                      </p>
                    </div>

                  </div>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FD802E] transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>

              {/* EXPERTISE */}
              <Reveal>
                <article className="group relative flex h-full flex-col overflow-hidden border border-paper/15 bg-[#233D4C]/30 p-6 transition-all duration-500 hover:border-[#FD802E]/60 hover:bg-[#233D4C]/50 md:min-h-[340px] md:p-7">

                  <div className="flex items-center justify-between">
                    <span className="mono-label text-[#FD802E]">
                      03 / EXPERTISE
                    </span>

                    <span className="text-sm text-paper/35 transition-colors group-hover:text-[#FD802E]">
                      ↗
                    </span>
                  </div>

                  <h4 className="font-display mt-10 text-3xl leading-tight text-paper">
                    Creative Disciplines
                  </h4>

                  <p className="mt-4 text-sm leading-[1.9] text-paper/65">
                    Bringing together visual storytelling, design
                    and strategic thinking to create meaningful work.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      "Photography",
                      "Videography",
                      "Film Production",
                      "Video Editing",
                      "Graphic Design",
                      "Brand Identity",
                      "Brand Strategy",
                      "Creative Direction",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="border border-paper/15 px-3 py-2 text-[11px] tracking-wide text-paper/75 transition-colors duration-300 hover:border-[#FD802E]/60 hover:text-[#FD802E]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-paper/15 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono-label text-paper/40">
                        BASED IN
                      </span>

                      <span className="text-sm text-paper/75">
                        {siteConfig.location ?? "Location on request"}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="mono-label text-paper/40">
                        AVAILABILITY
                      </span>

                      <span className="text-sm text-paper/75">
                        {siteConfig.availableForCommissions
                          ? "Available for commissions"
                          : "Booking by enquiry"}
                      </span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FD802E] transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>

            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          IN MY OWN WORDS — INDEPENDENT FULL-WIDTH SECTION
      ====================================================== */}
      <section
        id="about-reel"
        aria-labelledby="about-reel-heading"
        className="relative isolate overflow-hidden band-ink border-t border-paper/10 px-gutter pt-20 pb-16 text-paper md:pt-24 md:pb-20"
      >
        {/* Background atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(253,128,46,0.09),transparent_45%)]"
        />

        <div className="relative z-10">

          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="mono-label text-[#FD802E]">
                  ( In My Own Words )
                </p>

          <h2
  id="about-reel-heading"
  className="font-display mt-5 text-4xl leading-none tracking-tight md:text-6xl lg:text-7xl"
>
  <AnimatedHeading as="span" className="inline-flex">
    Beyond
  </AnimatedHeading>{" "}
  the work
  <span className="text-signal neon-text">.</span>
</h2>
              </div>

              <span className="mono-label hidden pb-1 text-paper/35 md:block">
                A short reel about who I am and how I work.
              </span>
            </div>
          </Reveal>

          {/* Video placeholder */}
          <Reveal>
            <div
              role="img"
              aria-label="MUFASA introduction reel coming soon"
              className="group relative mt-9 aspect-video w-full overflow-hidden border border-paper/15 bg-[#111] md:mt-12"
            >

              {/* Cinematic background */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(253,128,46,0.18),transparent_50%),linear-gradient(135deg,#171717_0%,#080808_60%,#182027_100%)] transition-transform duration-700 group-hover:scale-[1.025]"
              />

              {/* Grid texture */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(236,231,220,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(236,231,220,0.25)_1px,transparent_1px)] [background-size:40px_40px]"
              />

              {/* Play button + coming soon */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
                <div className="flex size-16 items-center justify-center rounded-full border border-[#FD802E]/70 text-[#FD802E] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#FD802E]/10 md:size-20">
                  <span className="ml-1 text-2xl">▶</span>
                </div>

                <span className="font-mono text-[9px] tracking-[0.3em] text-[#FD802E] md:text-[10px]">
                  REEL COMING SOON
                </span>
              </div>

              {/* Corner details */}
              <span className="mono-label absolute bottom-4 left-4 text-paper/40">
                OGINGA®
              </span>

              <span className="mono-label absolute bottom-4 right-4 text-paper/40">
                00:00
              </span>

              {/* Accent line */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 h-[2px] w-0 bg-[#FD802E] transition-all duration-700 group-hover:w-full"
              />

            </div>
          </Reveal>

        </div>
      </section>
    </>
  );
}
