"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import CaptureButton from "./capture-button";

const NAV = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Brands", href: "/#brands", sectionId: "brands" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

const WORK_LINKS = [
  { label: "Selected Work", note: "The portfolio", href: "/#work", sectionId: "work" },
  { label: "Behind the Scenes", note: "How it gets made", href: "/#behind-the-scenes", sectionId: "behind-the-scenes" },
];

// Page order, used to highlight the section being read
const SECTION_IDS = ["home", "about", "work", "services", "behind-the-scenes", "brands", "contact"];

type NavItem = (typeof NAV)[number];

// Scrolls to the section when it is on this page; otherwise the link navigates as usual
function scrollToSection(event: React.MouseEvent, href: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  const target = document.getElementById(href.split("#")[1] ?? "");
  if (!target) return;
  event.preventDefault();
  window.history.pushState(null, "", href);
  // Short wait lets the mobile menu release its scroll lock first
  window.setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
}

function WorkDropdown({ active, activeSection }: { active: boolean; activeSection: string | null }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        setOpen(false);
        setHovered(null);
      }}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href="/#work"
        aria-expanded={open}
        aria-current={active ? "location" : undefined}
        onClick={(event) => {
          setOpen(false);
          scrollToSection(event, "/#work");
        }}
        className={`mono-label link-underline relative inline-flex items-center gap-1 py-2 transition-colors duration-300 ${
          active || open ? "text-[#F28C28]" : "text-paper/60 hover:text-[#F28C28]"
        }`}
      >
        Work
        <ChevronDown
          size={12}
          aria-hidden="true"
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          // The top padding bridges the gap, so the menu stays open as the mouse moves down
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 8 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute left-1/2 top-full w-[290px] origin-top -translate-x-1/2 pt-3"
          >
            <div className="relative overflow-hidden rounded-[4px] border border-white/[0.12] bg-[#080808]/95 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <div aria-hidden="true" className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#F28C28]/20 blur-[50px]" />
              <span aria-hidden="true" className="absolute left-1 top-1 h-3 w-3 border-l border-t border-[#F28C28]/60" />
              <span aria-hidden="true" className="absolute bottom-1 right-1 h-3 w-3 border-b border-r border-[#F28C28]/60" />

              {WORK_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={(event) => {
                      setOpen(false);
                      scrollToSection(event, link.href);
                    }}
                    onMouseEnter={() => setHovered(link.href)}
                    onFocus={() => setHovered(link.href)}
                    className="group relative flex items-center gap-3 rounded-[3px] px-3 py-3"
                  >
                    {hovered === link.href && (
                      <motion.span
                        layoutId="work-highlight"
                        aria-hidden="true"
                        transition={{ duration: reduce ? 0 : 0.25 }}
                        className="absolute inset-0 rounded-[3px] border border-[#F28C28]/30 bg-[#F28C28]/10"
                      />
                    )}
                    <span className="mono-label relative text-[9px] text-[#F28C28]">0{index + 1}</span>
                    <span className="relative flex-1">
                      <span
                        className={`block font-display text-lg uppercase leading-tight transition-colors group-hover:text-[#F28C28] ${
                          activeSection === link.sectionId ? "text-[#F28C28]" : "text-paper"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="mt-1 block text-xs text-paper/45">{link.note}</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="relative -translate-x-1 text-[#F28C28] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    setHidden(false);
    lastY.current = window.scrollY;
  }, [pathname]);

  // Header scroll behaviour.
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        setScrolled(currentY > 24);
        setHidden(!menuOpen && currentY > lastY.current && currentY > 120);
        lastY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  // Track the active homepage section.
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    let frame = 0;

    const updateActiveSection = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;

        const scrollPosition = window.scrollY;
        const readingPosition = scrollPosition + window.innerHeight * 0.38;

        if (scrollPosition < 80) {
          setActiveSection("home");
          return;
        }

        let currentSection: string | null = null;

        for (const id of SECTION_IDS) {
          const section = document.getElementById(id);
          if (!section) continue;

          if (section.getBoundingClientRect().top + scrollPosition <= readingPosition) {
            currentSection = id;
          }
        }

        const atBottom =
          window.innerHeight + scrollPosition >= document.documentElement.scrollHeight - 10;

        if (atBottom && document.getElementById("contact")) currentSection = "contact";
        if (currentSection) setActiveSection(currentSection);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    const initialUpdate = window.setTimeout(updateActiveSection, 300);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(initialUpdate);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  const isActive = (item: NavItem) =>
    pathname === "/" &&
    (activeSection === item.sectionId ||
      (item.sectionId === "work" && activeSection === "behind-the-scenes"));

  return (
    <>
      <header
        aria-hidden={hidden && !menuOpen}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`flex h-[60px] items-center justify-between px-gutter transition-all duration-500 md:h-16 ${
            scrolled && !menuOpen
              ? "border-b border-[#F28C28]/15 bg-[#233D4C]/90 shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl"
              : "bg-transparent"
          }`}
        >
          <Link
            href="/"
            className="font-display text-[20px] leading-none text-paper transition-colors duration-300 hover:text-[#F28C28] md:text-2xl"
            aria-label="OGINGA MUFASA®: home"
          >
            OGINGA MUFASA
            <span className="align-super text-[0.55em] leading-none text-[#F28C28]">®</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV.map((item) => {
              const active = isActive(item);

              if (item.sectionId === "work") {
                return <WorkDropdown key={item.label} active={active} activeSection={activeSection} />;
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={`mono-label link-underline relative py-2 transition-colors duration-300 ${
                    active ? "text-[#F28C28]" : "text-paper/60 hover:text-[#F28C28]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <CaptureButton />
          </nav>

          <button
            type="button"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/15 bg-paper/[0.04] px-3.5 text-paper transition-all duration-300 hover:border-[#F28C28]/60 hover:bg-[#F28C28]/10 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="mono-label text-[10px] tracking-[0.16em] group-hover:text-[#F28C28]">MENU</span>
            <Menu size={17} strokeWidth={1.7} className="group-hover:text-[#F28C28]" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <MenuOverlay onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previousFocus = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  // On phones there is no hover, so Behind the Scenes sits under Work
  const items = [
    ...NAV.flatMap((item) =>
      item.sectionId === "work"
        ? [
            { label: item.label, href: item.href, sub: false },
            { label: "Behind the Scenes", href: "/#behind-the-scenes", sub: true },
          ]
        : [{ label: item.label, href: item.href, sub: false }]
    ),
    { label: "Start a project", href: "/#contact", sub: false },
  ];

  return (
    <motion.div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-[60] flex h-[100dvh] min-h-0 flex-col overflow-hidden bg-[#080808] text-paper"
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-16 h-72 w-72 rounded-full bg-[#233D4C]/40 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-24 h-64 w-64 rounded-full bg-[#F28C28]/10 blur-[100px]" />

      <div className="relative z-10 flex h-[60px] shrink-0 items-center justify-between border-b border-paper/10 px-gutter md:h-16">
        <Link href="/" onClick={onClose} className="font-display text-[20px] leading-none text-paper">
          OGINGA MUFASA
          <span className="align-super text-[0.55em] text-[#F28C28]">®</span>
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/15 px-3.5 text-paper transition-colors hover:border-[#F28C28]/60 hover:text-[#F28C28]"
        >
          <span className="mono-label text-[10px] tracking-[0.16em]">CLOSE</span>
          <X size={17} strokeWidth={1.7} />
        </button>
      </div>

      <nav
        aria-label="Mobile"
        className="relative z-10 ml-auto min-h-0 w-full max-w-2xl flex-1 overflow-y-auto overscroll-contain px-gutter pb-8 pt-5 text-right"
      >
        <p className="mono-label mb-3 text-[9px] tracking-[0.22em] text-paper/35">NAVIGATION / 001</p>

        {items.map((item, index) => (
          <motion.div
            key={item.label}
            initial={reduce ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.035 * index, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Link
              href={item.href}
              onClick={(event) => {
                onClose();
                scrollToSection(event, item.href);
              }}
              className="group flex min-h-[51px] flex-row-reverse items-center justify-between gap-4 border-b border-paper/10 py-2.5 text-right transition-colors duration-300 hover:border-[#F28C28]/40"
            >
              <span
                className={`min-w-0 break-words font-display leading-tight transition-colors duration-300 group-hover:text-[#F28C28] ${
                  item.sub ? "pr-4 text-lg text-paper/60" : "text-[clamp(1.35rem,6vw,2.35rem)] text-paper"
                }`}
              >
                {item.sub ? "↳ " : ""}
                {item.label}
              </span>
              <span className="flex w-12 shrink-0 items-center justify-end gap-2">
                <span className="mono-label text-[9px] tracking-[0.12em] text-paper/30 group-hover:text-[#F28C28]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <ArrowUpRight size={15} strokeWidth={1.5} className="text-[#F28C28]/60 group-hover:text-[#F28C28]" />
              </span>
            </Link>
          </motion.div>
        ))}
      </nav>
    </motion.div>
  );
}