"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, ExternalLink, Bot, Users, MessageSquare, ArrowUpRight, FileText } from "lucide-react";
import { PROJECT } from "@/lib/data";
import dynamic from "next/dynamic";
const PDFModal = dynamic(() => import("./PDFModal"), { ssr: false });

const ICON_MAP: Record<string, React.ReactNode> = {
  bot: <Bot size={18} />,
  users: <Users size={18} />,
  "message-square": <MessageSquare size={18} />,
};

export default function Projects() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 6, y: x * 6 });
  };

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-16"
        >
          <p className="font-mono text-xs mb-3" style={{ color: "#c07840", letterSpacing: "0.2em" }}>PROJECTS</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display" style={{ color: "#ede4d0" }}>
            What I&apos;ve built
          </h2>
        </motion.div>

        {/* Portal card — whole thing is a clickable launch pad */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovering(false); }}
          onMouseEnter={() => setHovering(true)}
          style={{
            transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: tilt.x === 0 ? "transform 0.5s ease" : "transform 0.1s ease",
          }}
          className="rounded-2xl overflow-hidden"
        >
          <div className="p-px rounded-2xl"
            style={{
              background: hovering
                ? "linear-gradient(135deg, rgba(192,120,64,0.55) 0%, rgba(125,168,130,0.35) 50%, rgba(196,162,72,0.4) 100%)"
                : "linear-gradient(135deg, rgba(192,120,64,0.35) 0%, rgba(125,168,130,0.25) 50%, rgba(196,162,72,0.2) 100%)",
              transition: "background 0.3s ease",
            }}
          >
            <div className="rounded-2xl p-8 md:p-10" style={{ background: "#1c1810" }}>
              <div className="grid md:grid-cols-2 gap-10">
                {/* Left — info */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono"
                      style={{ background: "rgba(192,120,64,0.1)", color: "#c07840", border: "1px solid rgba(192,120,64,0.25)" }}
                    >Featured Project</span>
                    <span className="text-xs font-mono" style={{ color: "#6a5840" }}>{PROJECT.subtitle}</span>
                  </div>

                  <h3 className="text-2xl font-bold font-display mb-3" style={{ color: "#ede4d0" }}>{PROJECT.title}</h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: "#a89068" }}>{PROJECT.description}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {PROJECT.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                        style={{ background: "rgba(196,162,72,0.08)", color: "#c4a248", borderColor: "rgba(196,162,72,0.2)" }}
                      >{t}</span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); setPdfOpen(true); }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                      style={{ background: "rgba(125,168,130,0.1)", border: "1px solid rgba(125,168,130,0.3)", color: "#7da882" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(125,168,130,0.2)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(125,168,130,0.1)")}
                    ><FileText size={14} /> View Report</button>
                    <a href={PROJECT.github} target="_blank" rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(196,162,72,0.15)", color: "#ede4d0" }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.4)")}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.15)")}
                    ><GitBranch size={14} /> GitHub</a>

                    {/* Portal button — the main CTA */}
                    {PROJECT.live && (
                      <a href={PROJECT.live} target="_blank" rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                        style={{
                          background: "rgba(192,120,64,0.14)",
                          border: "1px solid rgba(192,120,64,0.4)",
                          color: "#c07840",
                          boxShadow: hovering ? "0 0 16px rgba(192,120,64,0.25)" : "none",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "rgba(192,120,64,0.24)";
                          e.currentTarget.style.boxShadow = "0 0 20px rgba(192,120,64,0.35)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "rgba(192,120,64,0.14)";
                          e.currentTarget.style.boxShadow = hovering ? "0 0 16px rgba(192,120,64,0.25)" : "none";
                        }}
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Right — features + portal hint */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-5">
                    <p className="text-xs font-mono" style={{ color: "#4a3a28", letterSpacing: "0.15em" }}>KEY FEATURES</p>
                    {PROJECT.live && (
                      <a href={PROJECT.live} target="_blank" rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs font-mono transition-all group"
                        style={{ color: "#6a5840" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "#c07840")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "#6a5840")}
                      >
                        open project <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </div>

                  {PROJECT.features.map((f, i) => (
                    <motion.div key={f.title}
                      initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="flex gap-4 p-4 rounded-xl transition-all"
                      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(196,162,72,0.08)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.22)")}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.08)")}
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: "rgba(196,162,72,0.1)", color: "#c4a248", border: "1px solid rgba(196,162,72,0.2)" }}
                      >{ICON_MAP[f.icon]}</div>
                      <div>
                        <p className="text-sm font-semibold mb-1" style={{ color: "#ede4d0" }}>{f.title}</p>
                        <p className="text-xs leading-relaxed" style={{ color: "#6a5840" }}>{f.description}</p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Portal hint at bottom */}
                  {PROJECT.live && (
                    <a href={PROJECT.live} target="_blank" rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-mono transition-all mt-2"
                      style={{
                        background: "rgba(192,120,64,0.06)",
                        border: "1px dashed rgba(192,120,64,0.25)",
                        color: "#6a5840",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(192,120,64,0.12)";
                        e.currentTarget.style.borderColor = "rgba(192,120,64,0.5)";
                        e.currentTarget.style.color = "#c07840";
                        e.currentTarget.style.borderStyle = "solid";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(192,120,64,0.06)";
                        e.currentTarget.style.borderColor = "rgba(192,120,64,0.25)";
                        e.currentTarget.style.color = "#6a5840";
                        e.currentTarget.style.borderStyle = "dashed";
                      }}
                    >
                      <ArrowUpRight size={14} />
                      chill-n-flix.vercel.app
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-sm font-mono" style={{ color: "#4a3a28" }}>
            More projects on{" "}
            <a href="https://github.com/Kushal3096" target="_blank" rel="noopener noreferrer"
              className="transition-colors" style={{ color: "#c07840" }}
            >GitHub ↗</a>
          </p>
        </motion.div>
      </div>

      <PDFModal open={pdfOpen} onClose={() => setPdfOpen(false)} />
    </section>
  );
}
