"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Link2, Mail, ChevronDown } from "lucide-react";
import { PERSONAL } from "@/lib/data";
import ResumeModal from "./ResumeModal";

const TYPE_SEQUENCES = [
  { cmd: "whoami", out: "Kushal Sai Vema  —  Software Engineer" },
  { cmd: "cat stack.txt", out: "Python · Java · C++ · Go · React · Terraform · AWS · Kubernetes" },
  { cmd: "grep -i passion interests.log", out: "Full-Stack · AI · Infrastructure · Systems Design" },
  { cmd: "./status --check", out: "► Open to full-stack & infrastructure roles" },
];

const COMMANDS: Record<string, string> = {
  help: "Available commands:\n  whoami      — who am I\n  skills      — tech stack overview\n  experience  — work history\n  projects    — what I've built\n  contact     — get in touch\n  resume      — request my resume\n  blog        — my writing\n  clear       — clear terminal\n  sudo hire kushal — 👀",
  whoami: "Kushal Sai Vema — Software Engineer\nFull-Stack · Cloud · DevOps · AI\nCurrently based in Seattle, WA",
  skills: "Languages: Go, Python, Java, C++, TypeScript\nCloud: AWS, GCP, Azure, Terraform, Kubernetes\nFrontend: React, Next.js, Angular\nBackend: Node.js, Django, Spring Boot\nMonitoring: Grafana, Kibana, Elasticsearch",
  experience: "Rubrik Inc. — Software Engineer (Jun 2025–Apr 2026)\n  90% security uplift · 84% faster deploys · 95% less flaky tests\n\nG-MAC Technologies — Cloud Trainee (May 2021–Jul 2022)\n  Full-stack cloud applications",
  projects: "ChillNflix - Netflix Recommendation System\n  Full-stack clone + 3 AI-powered social features\n  Stack: JavaScript, Python, MongoDB, GPT-5, AWS",
  blog: "Navigating to blog...",
  resume: "__RESUME__",
  clear: "__CLEAR__",
  ls: "drwxr-xr-x  experience/\ndrwxr-xr-x  projects/\ndrwxr-xr-x  skills/\ndrwxr-xr-x  blog/\n-rw-r--r--  contact.txt\n-rw-r--r--  resume.pdf",
  pwd: "/home/kushal/portfolio",
  exit: "Nice try. You can't escape this terminal.",
  "sudo hire kushal": "✓ sudo: hire: command executed successfully\n[OK] Offer letter incoming...",
};

interface Line {
  type: "cmd" | "out" | "input-echo" | "user-out";
  text: string;
}

export default function Hero() {
  const [lines, setLines] = useState<Line[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [interactive, setInteractive] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [daysShipping, setDaysShipping] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString("en-US", {
        timeZone: PERSONAL.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setLocalTime(t);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const start = new Date(PERSONAL.rubrikStartDate).getTime();
    setDaysShipping(Math.floor((Date.now() - start) / 86400000));
  }, []);

  useEffect(() => {
    let cancelled = false;
    const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const run = async () => {
      await delay(2000);
      for (const seq of TYPE_SEQUENCES) {
        if (cancelled) return;
        let typed = "";
        for (const ch of seq.cmd) {
          if (cancelled) return;
          typed += ch;
          setLines((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last?.type === "cmd") {
              next[next.length - 1] = { type: "cmd", text: typed };
            } else {
              next.push({ type: "cmd", text: typed });
            }
            return next;
          });
          await delay(50 + Math.random() * 30);
        }
        await delay(280);
        setLines((prev) => [...prev, { type: "out", text: seq.out }]);
        await delay(500);
      }
      if (!cancelled) setInteractive(true);
    };
    run();
    return () => { cancelled = true; };
  }, []);

  // Scroll only the terminal container — NOT the page
  useEffect(() => {
    const container = bottomRef.current?.parentElement;
    if (container) container.scrollTop = container.scrollHeight;
  }, [lines]);

  const handleCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    setLines((prev) => [...prev, { type: "input-echo", text: raw }]);
    setInputVal("");
    if (cmd === "__clear__" || cmd === "clear") { setLines([]); return; }
    if (cmd === "resume") {
      setLines((prev) => [...prev, { type: "user-out", text: "Opening resume request form..." }]);
      setResumeOpen(true);
      return;
    }
    if (cmd === "blog") { window.location.href = "/blog"; return; }
    const match = Object.keys(COMMANDS).find((k) => k === cmd);
    const response = match ? COMMANDS[match] : "command not found: " + cmd + "  (try 'help')";
    setLines((prev) => [...prev, { type: "user-out", text: response }]);
  };

  const cV = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 1.8 } } };
  const it = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-4 pt-24 pb-12 relative overflow-hidden gradient-mesh">
      <div className="absolute top-1/4 -left-32 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(192,120,64,0.08) 0%, transparent 70%)", filter: "blur(48px)" }} />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(125,168,130,0.07) 0%, transparent 70%)", filter: "blur(48px)" }} />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div variants={cV} initial="hidden" animate="show">
          <motion.div variants={it} className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#6aa870" }} />
            <span className="font-mono text-xs" style={{ color: "#6a5840" }}>{PERSONAL.location} · {localTime} PST</span>
            <span className="font-mono text-xs ml-4" style={{ color: "#4a3a28" }}>
              Shipping code for <span style={{ color: "#c07840" }}>{daysShipping}</span> days
            </span>
          </motion.div>

          <motion.h1 variants={it} className="font-display leading-tight mb-3" style={{ fontSize: "clamp(2.8rem, 7vw, 4.5rem)", fontWeight: 700 }}>
            <span style={{ color: "#ede4d0" }}>Kushal</span>
            <br />
            <span className="gradient-text">Sai Vema</span>
          </motion.h1>

          <motion.div variants={it} className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1" style={{ maxWidth: "40px", background: "rgba(196,162,72,0.5)" }} />
            <p className="font-mono text-sm" style={{ color: "#a89068" }}>Software Engineer</p>
          </motion.div>

          <motion.p variants={it} className="text-lg mb-8 leading-relaxed" style={{ color: "#6a5840", maxWidth: "420px" }}>
            Full-Stack · Cloud · DevOps · AI — building infrastructure that ships faster, breaks less, and scales further.
          </motion.p>

          <motion.div variants={it} className="flex flex-wrap gap-3 mb-8">
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(196,162,72,0.15)", color: "#ede4d0" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.4)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.15)")}
            ><GitBranch size={15} /> GitHub</a>
            <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{ background: "rgba(192,120,64,0.08)", border: "1px solid rgba(192,120,64,0.25)", color: "#c07840" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.16)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.08)")}
            ><Link2 size={15} /> LinkedIn</a>
            <a href={"mailto:" + PERSONAL.email}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{ background: "rgba(125,168,130,0.08)", border: "1px solid rgba(125,168,130,0.25)", color: "#7da882" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(125,168,130,0.16)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(125,168,130,0.08)")}
            ><Mail size={15} /> Email</a>
          </motion.div>

          <motion.div variants={it} className="flex items-center gap-2">
            <ChevronDown size={14} className="animate-bounce" style={{ color: "#4a3a28" }} />
            <span className="text-xs font-mono" style={{ color: "#4a3a28" }}>scroll to explore</span>
          </motion.div>
        </motion.div>

        {/* Warm amber terminal */}
        <motion.div
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2, duration: 0.6 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: "rgba(14,11,7,0.97)", border: "1px solid rgba(196,162,72,0.18)", boxShadow: "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(196,162,72,0.06)" }}
        >
          <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: "1px solid rgba(196,162,72,0.1)", background: "rgba(0,0,0,0.25)" }}>
            <div className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#f59e0b" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#6aa870" }} />
            <span className="ml-2 text-xs font-mono" style={{ color: "#4a3a28" }}>~ kushal — bash</span>
          </div>

          <div className="p-4 font-mono text-sm overflow-y-auto" style={{ height: "320px", color: "#a89068" }}
            onClick={() => interactive && inputRef.current?.focus()}
          >
            {lines.map((line, i) => (
              <div key={i} className="mb-1 leading-relaxed whitespace-pre-wrap break-words">
                {line.type === "cmd" && (
                  <span>
                    <span style={{ color: "#c07840" }}>❯ </span>
                    <span style={{ color: "#ede4d0" }}>{line.text}</span>
                    {i === lines.length - 1 && !interactive && <span className="cursor-blink ml-0.5" style={{ color: "#c4a248" }}>▋</span>}
                  </span>
                )}
                {line.type === "input-echo" && (
                  <span><span style={{ color: "#c07840" }}>❯ </span><span style={{ color: "#ede4d0" }}>{line.text}</span></span>
                )}
                {(line.type === "out" || line.type === "user-out") && (
                  <span style={{ color: "#c4a248" }}>{line.text}</span>
                )}
              </div>
            ))}
            {interactive && (
              <div className="flex items-center mt-1">
                <span style={{ color: "#c07840" }}>❯ </span>
                <input ref={inputRef} value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && inputVal.trim()) handleCommand(inputVal); }}
                  className="flex-1 bg-transparent outline-none ml-1 font-mono text-sm"
                  style={{ color: "#ede4d0", caretColor: "#c4a248" }}
                  autoFocus spellCheck={false} autoComplete="off"
                />
                <span className="cursor-blink" style={{ color: "#c4a248" }}>▋</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {interactive && (
            <div className="px-4 py-2 text-xs font-mono" style={{ borderTop: "1px solid rgba(196,162,72,0.08)", color: "#4a3a28" }}>
              type <span style={{ color: "#c4a248" }}>help</span> for commands
            </div>
          )}
        </motion.div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
