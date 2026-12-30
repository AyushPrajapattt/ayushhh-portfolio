"use client";

import { Code2, Cpu, Layers, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { skillGroups, type SkillGroup } from "@/data/projects";
import { SpotlightCard } from "./SpotlightCard";

const iconMap: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  layers: Layers,
  workflow: Workflow,
};

export function Skills() {
  return (
    <section id="skills" className="dark-section pt-8">
      <div className="wrap">
        <p className="section-label mono">{"// TECHNICAL ARSENAL"}</p>
        <h2 className="section-heading">
          Skills &amp; <em>Technologies</em>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.icon];
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                <SpotlightCard className="h-full">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.06] text-[#c4b5fd]">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className="text-[20px] font-bold tracking-[-0.025em] text-white">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/[0.09] bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-zinc-200 transition-colors hover:border-[#6d5efc]/50 hover:bg-[#6d5efc]/12 hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
