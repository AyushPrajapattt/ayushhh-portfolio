"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { aboutStatement, stats } from "@/data/projects";

function CountUp({ target, active }: { target: number; active: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVal(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = target > 100 ? 1100 : 900;
    const startFrom = target > 100 ? Math.max(0, target - 40) : 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(startFrom + (target - startFrom) * eased));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return <>{val}</>;
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [litRatio, setLitRatio] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);

  const words = useMemo(() => aboutStatement.split(" "), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Start illuminating when section enters lower 80% of viewport; finish by center-top
      const start = vh * 0.85;
      const end = vh * 0.15;
      const p = (start - rect.top) / (start - end + rect.height * 0.28);
      setLitRatio(Math.min(1, Math.max(0, p)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const litCount = Math.round(litRatio * words.length);

  return (
    <section id="about" ref={sectionRef} className="dark-section">
      <div className="wrap">
        <p className="section-label mono">{"// ABOUT ME"}</p>
        <h2 className="section-heading">
          The person behind <em>the commits</em>
        </h2>

        <p
          className="mt-9 max-w-[1080px] font-semibold tracking-[-0.035em]"
          style={{
            fontSize: "clamp(25px, 3.2vw, 46px)",
            lineHeight: 1.24,
          }}
        >
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="transition-colors duration-300"
              style={{ color: idx < litCount ? "#ffffff" : "#2c2c33" }}
            >
              {word}
              {idx < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        {/* 4-column animated stats row */}
        <div
          ref={statsRef}
          className="mt-[76px] grid grid-cols-2 gap-y-8 border-t border-white/[0.09] md:grid-cols-4 md:gap-y-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="pr-5 pt-7">
              <div
                className="font-bold tabular-nums leading-none tracking-[-0.05em] text-white"
                style={{ fontSize: "clamp(38px, 4.8vw, 70px)" }}
              >
                <CountUp target={stat.value} active={statsVisible} />
                {stat.suffix ?? ""}
              </div>
              <p className="mono mt-3 text-[11.5px] leading-[1.35] tracking-[0.18em] text-[#8b8b95]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
