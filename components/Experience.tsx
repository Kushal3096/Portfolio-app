"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronDown, ChevronUp, MapPin, Calendar } from "lucide-react";
import { EXPERIENCE } from "@/lib/data";

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref} className="metric-value">{count}{suffix}</span>;
}

export default function Experience() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const isClay = (color: string) => color === "cyan";
  const accentColor = (color: string) => isClay(color) ? "#c07840" : "#7da882";
  const accentDim = (color: string) => isClay(color) ? "rgba(192,120,64,0.12)" : "rgba(125,168,130,0.12)";
  const accentBorder = (color: string) => isClay(color) ? "rgba(192,120,64,0.28)" : "rgba(125,168,130,0.28)";
  const accentGlow = (color: string) => isClay(color) ? "rgba(192,120,64,0.4)" : "rgba(125,168,130,0.4)";

  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-16"
        >
          <p className="font-mono text-xs mb-3" style={{ color: "#c07840", letterSpacing: "0.2em" }}>EXPERIENCE</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display" style={{ color: "#ede4d0" }}>
            Where I&apos;ve shipped
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(196,162,72,0.3), transparent)" }} />

          <div className="space-y-12">
            {EXPERIENCE.map((job, idx) => (
              <motion.div key={job.id}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-2 md:left-[18px] top-8 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: accentColor(job.color), background: "#0e0b07", boxShadow: "0 0 12px " + accentGlow(job.color) }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: accentColor(job.color) }} />
                </div>

                {/* Date + location pill bar */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold"
                    style={{ background: accentDim(job.color), border: "1px solid " + accentBorder(job.color), color: accentColor(job.color) }}
                  >
                    <Calendar size={11} />{job.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(196,162,72,0.12)", color: "#a89068" }}
                  >
                    <MapPin size={11} />{job.location}
                  </span>
                </div>

                {/* Card */}
                <div className="rounded-2xl p-6 glass glass-hover transition-all">
                  <div className="flex flex-wrap items-start gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: "#ede4d0" }}>{job.role}</h3>
                      <p className="font-semibold" style={{ color: accentColor(job.color) }}>{job.company}</p>
                    </div>
                  </div>

                  <p className="text-sm mb-6 leading-relaxed" style={{ color: "#a89068" }}>{job.summary}</p>

                  {job.metrics.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                      {job.metrics.map((m) => (
                        <div key={m.label} className="metric-card rounded-xl p-3 text-center"
                          style={{ background: "rgba(196,162,72,0.07)", border: "1px solid rgba(196,162,72,0.14)" }}
                        >
                          <div className="text-2xl font-bold font-mono mb-1" style={{ color: "#c4a248" }}>
                            <AnimatedCounter target={m.value} suffix={m.suffix} />
                          </div>
                          <div className="text-xs leading-tight" style={{ color: "#6a5840" }}>{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setExpanded((e) => ({ ...e, [job.id]: !e[job.id] }))}
                    className="flex items-center gap-2 text-xs font-mono mb-4 transition-colors"
                    style={{ color: expanded[job.id] ? accentColor(job.color) : "#6a5840" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = accentColor(job.color))}
                    onMouseLeave={(e) => (e.currentTarget.style.color = expanded[job.id] ? accentColor(job.color) : "#6a5840")}
                  >
                    {expanded[job.id] ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    {expanded[job.id] ? "Hide details" : "Show details"}
                  </button>

                  {expanded[job.id] && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }} className="space-y-2 mb-6"
                    >
                      {job.bullets.map((bullet, i) => (
                        <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "#a89068" }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: accentColor(job.color) }} />
                          {bullet}
                        </li>
                      ))}
                    </motion.ul>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                        style={isClay(job.color)
                          ? { background: "rgba(192,120,64,0.07)", color: "#c07840", borderColor: "rgba(192,120,64,0.18)" }
                          : { background: "rgba(125,168,130,0.07)", color: "#7da882", borderColor: "rgba(125,168,130,0.18)" }
                        }
                      >{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
