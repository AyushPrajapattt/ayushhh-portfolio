"use client";

import { motion } from "framer-motion";
import { expertiseItems } from "@/data/projects";
import { SpotlightCard } from "./SpotlightCard";

export function Expertise() {
  return (
    <section id="expertise" className="dark-section pt-16">
      <div className="wrap">
        <p className="section-label mono">{"// EXPERTISE"}</p>
        <h2 className="section-heading">
          What I do <em>best</em>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseItems.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full min-h-[248px] flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
                      {item.index}
                    </span>
                    <span className="mono text-[12px] font-semibold text-[#6d5efc]">
                      {"{ }"}
                    </span>
                  </div>

                  <h3 className="mt-9 text-[25px] font-bold leading-tight tracking-[-0.035em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#a1a1aa]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="mono rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-[#c4c4cc]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
