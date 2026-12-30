"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/projects";

export function BootScreen() {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Respect reduced motion & skip repeat boot on same tab session
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("ap_boot_seen") === "1";
    if (reduced || seen) {
      setHidden(true);
      return;
    }

    document.body.classList.add("booting");
    const duration = 1250;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / duration);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - p, 3);
      setPercent(Math.round(eased * 100));

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("ap_boot_seen", "1");
        setTimeout(() => {
          setDone(true);
          document.body.classList.remove("booting");
        }, 120);
        setTimeout(() => setHidden(true), 1250);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("booting");
    };
  }, []);

  if (hidden) return null;

  const [firstName, lastName] = site.name.toUpperCase().split(" ");

  return (
    <div
      aria-hidden={done}
      className="fixed inset-0 z-[100] grid grid-rows-[auto_1fr_auto] bg-[#070708] transition-[clip-path] duration-[1100ms]"
      style={{
        padding: "28px clamp(20px, 4vw, 56px)",
        clipPath: done ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
        transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
    >
      {/* Top Bar */}
      <div className="mono flex items-center justify-between text-[11px] tracking-[0.22em] text-[#7d7d86]">
        <span>INITIALIZING SYSTEM</span>
        <span className="font-bold text-white">PORTFOLIO 2026</span>
      </div>

      {/* Center Display Name */}
      <div className="flex flex-col justify-center">
        <div
          className="font-extrabold uppercase leading-[0.86] tracking-[-0.055em]"
          style={{ fontSize: "clamp(54px, 11vw, 172px)" }}
        >
          <div className="overflow-hidden">
            <span
              className="block text-white"
              style={{ animation: "bootSlot 0.7s cubic-bezier(0.2,0.8,0.2,1) both" }}
            >
              {firstName}
            </span>
          </div>
          <div className="overflow-hidden">
            <span
              className="block text-[#4b4b52]"
              style={{ animation: "bootSlot 0.7s 0.12s cubic-bezier(0.2,0.8,0.2,1) both" }}
            >
              {lastName}
            </span>
          </div>
        </div>
        <p className="mono mt-[22px] text-[13px] tracking-[0.26em] text-[#a5a5ae]">
          {site.role.toUpperCase()}
        </p>
      </div>

      {/* Bottom Progress */}
      <div className="flex flex-col gap-4">
        <div className="flex items-end justify-end">
          <span
            className="font-extrabold tabular-nums leading-[0.9] tracking-[-0.06em] text-white"
            style={{ fontSize: "clamp(72px, 14vw, 210px)" }}
          >
            {percent}%
          </span>
        </div>

        <div className="h-[1px] w-full bg-[#222226]">
          <div
            className="h-full bg-white transition-[width] duration-75"
            style={{
              width: `${percent}%`,
              boxShadow: "0 0 14px rgba(255,255,255,0.7)",
            }}
          />
        </div>

        <div className="mono flex items-center justify-between text-[11px] tracking-[0.2em] text-[#7d7d86]">
          <span className="inline-flex items-center gap-2.5">
            <span className="status-dot" />
            LOADING MODULES...
          </span>
          <span>SECURE CONNECTION</span>
        </div>
      </div>
    </div>
  );
}
