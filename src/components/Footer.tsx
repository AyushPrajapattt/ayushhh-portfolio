import { ArrowRight } from "lucide-react";
import { navLinks, site } from "@/data/projects";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/[0.09] bg-[#09090b] pt-[84px]">
      <div className="wrap">
        {/* 4-column info strip */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div>
            <p className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
              {"// SYSTEM ARCHITECTURE"}
            </p>
            <p className="mt-2.5 text-[15px] font-medium text-[#d4d4d8]">
              {site.role}
            </p>
          </div>

          <div>
            <p className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
              {"// STATUS"}
            </p>
            <p className="mt-2.5 inline-flex items-center gap-2.5 text-[15px] font-medium text-[#d4d4d8]">
              <span className="status-dot" />
              <span>{site.availability}</span>
            </p>
          </div>

          <div>
            <p className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
              {"// NAVIGATION"}
            </p>
            <a
              href="#work"
              className="mt-2.5 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#d4d4d8] transition-colors hover:text-white"
            >
              <span>View work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div>
            <p className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
              {"// REGION"}
            </p>
            <p className="mt-2.5 text-[15px] font-medium text-[#d4d4d8]">
              {site.regionLabel}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/[0.09] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-[13px] text-[#a1a1aa] transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-5">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#a1a1aa] transition-colors hover:text-white">GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#a1a1aa] transition-colors hover:text-white">LinkedIn</a>
            <a href={`mailto:${site.email}`} className="text-[13px] text-[#a1a1aa] transition-colors hover:text-white">Email</a>
          </div>
        </div>

        {/* Giant display gradient name */}
        <div className="mt-[64px] text-center">
          <p className="footer-giant">{site.name.toUpperCase()}</p>
        </div>

        {/* Legal bar */}
        <div className="mono flex flex-col items-center justify-between gap-2 pb-7 pt-6 text-[11px] tracking-[0.14em] text-[#6b6b75] sm:flex-row">
          <span>© 2026 {site.name.toUpperCase()}</span>
          <span>B.TECH CSE (AI) &apos;27 · FULL OWNERSHIP</span>
        </div>
      </div>
    </footer>
  );
}
