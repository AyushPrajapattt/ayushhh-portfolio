"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { heroPhases, site } from "@/data/projects";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / totalScrollable));
      setProgress(raw);

      const idx = heroPhases.findIndex((ph) => raw >= ph.range[0] && raw < ph.range[1]);
      setPhaseIdx(idx === -1 ? heroPhases.length - 1 : idx);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const frameNumber = String(Math.min(120, Math.max(1, Math.round(progress * 119) + 1))).padStart(
    3,
    "0"
  );
  const avatarScale = 1 + progress * 0.08;
  const phase = heroPhases[phaseIdx];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-[#e9e9eb] text-[#0d0d0f]"
      style={{ height: "300vh" }}
    >
      <div className="hero-backdrop sticky top-0 h-[100svh] overflow-hidden">
        <div className="hero-grain" aria-hidden="true" />

        {/* Inner constrained stage */}
        <div className="wrap relative z-10 h-full">
          {/* Top-right Frame Counter (Desktop) */}
          <div className="mono absolute right-0 top-[96px] hidden text-[11px] font-medium tracking-[0.2em] text-[#6d6d75] md:block">
            FRAME {frameNumber} / 120
          </div>

          {/* Centerpiece Circular Portrait */}
          <div
            className="hero-portrait pointer-events-none absolute left-1/2 z-[2] bottom-[calc(76svh_-_min(58svh,_88vw))] overflow-hidden rounded-full md:bottom-[11svh]"
            style={{
              maxWidth: "88vw",
              maxHeight: "88vw",
              transformOrigin: "50% 100%",
              transform: `translateX(-50%) scale(${avatarScale.toFixed(4)})`,
              boxShadow: "0 50px 90px -40px rgba(0, 0, 0, 0.48)",
            }}
          >
            <Image
              src={site.avatar}
              alt={`${site.name} portrait`}
              className="h-full w-full object-cover object-top"
              width={580}
              height={580}
              priority
              sizes="(max-width: 768px) 88vw, 58svh"
            />
          </div>

          {/* Left Editorial Eyebrow + Overlapping Headline */}
          <div className="absolute left-0 top-[14%] z-[3] w-full md:top-[38%] md:w-auto">
            <p className="mono text-[12px] font-semibold tracking-[0.2em] text-[#3a3a40] md:text-[13px]">
              HI, I&apos;M{" "}
              <span className="hero-name-underline text-[#0d0d0f]">
                {site.name.toUpperCase()}
              </span>
            </p>

            <div className="mt-5 md:mt-6">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={phaseIdx}
                  initial={{ opacity: 0, filter: "blur(12px)", y: 14 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(10px)", y: -10 }}
                  transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
                  className="font-extrabold uppercase leading-[0.86] tracking-[-0.06em]"
                  style={{ fontSize: "clamp(48px, 8.2vw, 138px)" }}
                >
                  <span className="hero-gradient-text block">{phase.line1}</span>
                  <span className="hero-gradient-text block">{phase.line2}</span>
                </motion.h1>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column Editorial Copy (Desktop) */}
          <div className="hero-right-copy absolute right-0 top-[42%] z-[3] hidden w-[min(290px,26%)] md:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={phaseIdx}
                initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(6px)", y: -6 }}
                transition={{ duration: 0.36, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <p className="mono text-[11.5px] font-semibold tracking-[0.14em] text-[#0d0d0f]">
                  {phase.eyebrow}
                </p>
                <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[#4a4a52]">
                  {phase.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom-Left Scroll Scrub Hint (Desktop) */}
          <div className="absolute bottom-[34px] left-0 z-[3] hidden md:block">
            <p className="mono inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#4a4a52]">
              <ArrowDown className="h-3.5 w-3.5" />
              <span>SCROLL TO SCRUB TIMELINE</span>
            </p>
            <div className="mt-2.5 h-[2px] w-[200px] overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full bg-[#0d0d0f]"
                style={{ width: `${Math.max(4, progress * 100)}%` }}
              />
            </div>
          </div>

          {/* Bottom CTAs */}
          <div className="absolute bottom-[28px] left-0 right-auto z-[3] flex items-center gap-2.5 md:bottom-[30px] md:left-auto md:right-0">
            <a
              href="#work"
              className="inline-flex h-[50px] items-center gap-2 rounded-full bg-white px-6 text-[14px] font-semibold text-[#0d0d0f] transition-transform duration-200 hover:-translate-y-0.5 md:h-[52px] md:px-7"
              style={{ boxShadow: "0 14px 30px -18px rgba(0, 0, 0, 0.4)" }}
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-[50px] items-center rounded-full bg-[#0d0d0f] px-6 text-[14px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 md:h-[52px] md:px-7"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
