"use client";

import { motion } from "framer-motion";
import { roadmapStages } from "@/data/projects";

export function Roadmap() {
  return (
    <section id="roadmap" className="dark-section pt-12">
      <div className="wrap">
        <p className="section-label mono">{"// ENGINEERING ROADMAP"}</p>
        <h2 className="section-heading">
          Core Execution <em>Roadmap</em>
        </h2>

        <div className="roadmap-track mt-20 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {roadmapStages.map((stage, idx) => (
            <motion.div
              key={stage.stage}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="relative pt-11"
            >
              {/* Node ring aligned to horizontal beam */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-[4px] h-[15px] w-[15px] rounded-full border-2 border-white bg-[#09090b]"
                style={{ boxShadow: "0 0 0 6px rgba(255,255,255,0.06)" }}
              />

              <div className="flex items-center justify-between gap-2">
                <span className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
                  {stage.stage}
                </span>
                <span className="mono text-[10.5px] tracking-[0.12em] text-[#6d5efc]">
                  {stage.period}
                </span>
              </div>

              <h3 className="mt-3 text-[22px] font-bold tracking-[-0.03em] text-white">
                {stage.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#a1a1aa]">
                {stage.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {stage.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/[0.09] bg-white/[0.05] px-3 py-1 text-[12px] font-medium text-zinc-200"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
