"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import { featuredProjects } from "@/data/projects";
import { SpotlightCard } from "./SpotlightCard";

export function Projects() {
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  const scrollByCard = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const cardWidth = Math.min(440, window.innerWidth * 0.84) + 18;
    el.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow direct link clicks without hijacking
    if ((e.target as HTMLElement).closest("a, button")) return;
    const el = railRef.current;
    if (!el) return;
    setDragging(true);
    dragState.current = { startX: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const el = railRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.15;
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => setDragging(false);

  return (
    <section id="work" className="dark-section overflow-hidden">
      <div className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="section-label mono">{"// PORTFOLIO WORK"}</p>
          <h2 className="section-heading">
            Featured Engineering <em>Projects</em>
          </h2>
        </div>

        {/* Circular carousel controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous project"
            className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-white transition-colors hover:bg-white/[0.12]"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next project"
            className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-white transition-colors hover:bg-white/[0.12]"
          >
            <ArrowRight className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      {/* Horizontal snap-scroll rail */}
      <div
        ref={railRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerLeave={stopDragging}
        className={`no-scrollbar mt-14 flex snap-x snap-mandatory gap-[18px] overflow-x-auto pb-5 ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{
          paddingLeft: "max(24px, calc((100vw - 1240px) / 2))",
          paddingRight: "max(24px, calc((100vw - 1240px) / 2))",
        }}
      >
        {featuredProjects.map((project) => (
          <article
            key={project.id}
            className="w-[min(440px,84vw)] shrink-0 snap-center"
          >
            <SpotlightCard className="flex h-full min-h-[510px] flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5">
              <div>
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
                    {project.index}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.status === "LIVE" && (
                      <span className="mono inline-flex items-center gap-1.5 rounded-full border border-[#3ddc84]/35 bg-[#3ddc84]/12 px-2.5 py-1 text-[10px] font-semibold text-[#3ddc84]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3ddc84]" />
                        LIVE
                      </span>
                    )}
                    {project.status === "WIP" && (
                      <span className="mono rounded-full border border-amber-400/35 bg-amber-400/12 px-2.5 py-1 text-[10px] font-semibold text-amber-300">
                        WIP
                      </span>
                    )}
                    {project.status === "PRIVATE" && (
                      <span className="mono inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold text-zinc-300">
                        <Lock className="h-2.5 w-2.5" />
                        PRIVATE
                      </span>
                    )}
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.07] px-3 py-1 text-[11.5px] font-medium text-zinc-200">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      {project.primaryLang}
                    </span>
                  </div>
                </div>

                {/* Bespoke dark glass thumbnail */}
                <div className="relative my-5 h-[188px] overflow-hidden rounded-[16px] border border-white/[0.09] bg-[#0c0c0f]">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    draggable={false}
                    sizes="(max-width: 768px) 84vw, 440px"
                  />
                </div>

                {/* Title & Description */}
                <h3 className="text-[26px] font-bold leading-tight tracking-[-0.035em] text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#a1a1aa]">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="mono rounded-lg bg-white/[0.05] px-2.5 py-1 text-[10.5px] text-[#c4c4cc]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.09] pt-4">
                <div className="flex items-center gap-4">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.16em] text-white transition-opacity hover:opacity-75"
                    >
                      CODE
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="mono inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#6d6d75]">
                      {project.status === "PRIVATE" && <Lock className="h-2.5 w-2.5" />}
                      {project.status === "PRIVATE" ? "PRIVATE PROJECT" : "PROJECT DETAILS"}
                    </span>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono inline-flex items-center gap-1 text-[11.5px] font-semibold tracking-[0.14em] text-[#3ddc84] transition-opacity hover:opacity-80"
                    >
                      LIVE DEMO
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <span className="mono truncate text-[10.5px] tracking-[0.06em] text-[#8b8b95]">
                  {project.slug}
                </span>
              </div>
            </SpotlightCard>
          </article>
        ))}
      </div>
    </section>
  );
}
