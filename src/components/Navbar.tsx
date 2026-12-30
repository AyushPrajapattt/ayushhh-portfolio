"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "@/data/projects";

export function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("top");
      if (heroEl) {
        const threshold = heroEl.offsetHeight - 110;
        setDarkMode(window.scrollY >= threshold);
      }

      // Highlight current section
      const sectionIds = ["contact", "skills", "roadmap", "work", "expertise", "about", "top"];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) {
          setActiveHref(id === "roadmap" ? "#skills" : `#${id}`);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-[18px] z-30">
        <div
          className="wrap pointer-events-auto flex h-[58px] items-center justify-between rounded-full border transition-colors duration-400"
          style={{
            padding: "0 10px 0 22px",
            backdropFilter: "blur(18px) saturate(1.4)",
            WebkitBackdropFilter: "blur(18px) saturate(1.4)",
            background: darkMode ? "rgba(16, 16, 19, 0.72)" : "rgba(255, 255, 255, 0.66)",
            borderColor: darkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.07)",
            color: darkMode ? "#ffffff" : "#0d0d0f",
          }}
        >
          {/* Left Brand */}
          <a
            href="#top"
            className="text-[19px] font-extrabold tracking-[-0.03em] transition-opacity hover:opacity-80"
          >
            {site.brandMark}
            <span className="text-[#6d5efc]">.</span>
          </a>

          {/* Center Nav (Desktop) */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-[13px] py-2 text-[13.5px] font-medium transition-all duration-200"
                  style={{
                    opacity: isActive ? 1 : 0.72,
                    background: isActive
                      ? darkMode
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(0,0,0,0.07)"
                      : "transparent",
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="inline-flex h-[40px] items-center gap-1.5 rounded-full px-[18px] text-[13.5px] font-semibold transition-transform duration-200 hover:-translate-y-[1px]"
              style={{
                background: darkMode ? "#ffffff" : "#0d0d0f",
                color: darkMode ? "#0d0d0f" : "#ffffff",
              }}
            >
              <span>Hire Me</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border transition-colors md:hidden"
              style={{
                borderColor: darkMode ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.1)",
                background: darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
              }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-x-4 top-[88px] z-40 rounded-3xl border border-white/10 bg-[#101013]/95 p-4 text-white shadow-2xl md:hidden"
            style={{ backdropFilter: "blur(20px)" }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
