"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-16"
        >
          <p className="font-mono text-xs mb-3" style={{ color: "#c07840", letterSpacing: "0.2em" }}>SKILLS</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display" style={{ color: "#ede4d0" }}>
            The full stack
          </h2>
        </motion.div>

        <div className="space-y-6">
          {SKILLS.map((group, gi) => (
            <motion.div key={group.category}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: gi * 0.08 }}
              className="rounded-2xl p-5 glass"
            >
              <p className="text-xs font-mono mb-4" style={{ color: "#6a5840", letterSpacing: "0.12em" }}>
                {group.category.toUpperCase()}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ii) => (
                  <motion.span key={item}
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }} transition={{ delay: gi * 0.05 + ii * 0.03 }}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className={"px-3 py-1.5 rounded-lg text-xs font-mono border cursor-default transition-shadow " + group.tagClass}
                    style={{ transition: "transform 0.15s ease, box-shadow 0.15s ease" }}
                  >{item}</motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
