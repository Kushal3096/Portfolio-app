"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { EDUCATION } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-16"
        >
          <p className="font-mono text-xs mb-3" style={{ color: "#c07840", letterSpacing: "0.2em" }}>EDUCATION</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display" style={{ color: "#ede4d0" }}>
            Academic background
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, i) => (
            <motion.div key={edu.school}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="rounded-2xl p-6 glass glass-hover transition-all"
              style={edu.highlight ? { borderColor: "rgba(192,120,64,0.28)" } : {}}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: edu.highlight ? "rgba(192,120,64,0.1)" : "rgba(125,168,130,0.1)",
                  border: "1px solid " + (edu.highlight ? "rgba(192,120,64,0.25)" : "rgba(125,168,130,0.25)"),
                  color: edu.highlight ? "#c07840" : "#7da882",
                }}
              ><GraduationCap size={18} /></div>

              {edu.highlight && (
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-mono mb-3"
                  style={{ background: "rgba(192,120,64,0.1)", color: "#c07840", border: "1px solid rgba(192,120,64,0.25)" }}
                >Masters</span>
              )}

              <h3 className="font-semibold text-base mb-1" style={{ color: "#ede4d0" }}>{edu.school}</h3>
              <p className="text-sm mb-1" style={{ color: edu.highlight ? "#c07840" : "#7da882" }}>{edu.degree}</p>
              <p className="text-xs font-mono mb-4" style={{ color: "#6a5840" }}>{edu.specialization}</p>

              <div className="flex flex-col gap-1 mb-5 text-xs font-mono" style={{ color: "#4a3a28" }}>
                <div className="flex items-center gap-1.5"><Calendar size={11} /> {edu.period}</div>
                <div className="flex items-center gap-1.5"><MapPin size={11} /> {edu.location}</div>
              </div>

              <div>
                <p className="text-xs font-mono mb-3" style={{ color: "#4a3a28", letterSpacing: "0.1em" }}>RELEVANT COURSES</p>
                <div className="flex flex-wrap gap-2">
                  {edu.courses.map((c) => (
                    <span key={c} className="px-2.5 py-1 rounded-lg text-xs border"
                      style={{ background: "rgba(255,255,255,0.02)", color: "#a89068", borderColor: "rgba(196,162,72,0.1)" }}
                    >{c}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
