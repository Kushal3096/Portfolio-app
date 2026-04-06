"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Zap } from "lucide-react";

const STAGES = [
  { name: "build",    duration: 2100 },
  { name: "test",     duration: 3400 },
  { name: "security", duration: 2800 },
  { name: "deploy",   duration: 4200 },
];

type StageStatus = "pending" | "running" | "done";
interface StageState { status: StageStatus; elapsed: number; }

export default function PipelineWidget() {
  const [collapsed, setCollapsed] = useState(false);
  const [stages, setStages] = useState<StageState[]>(
    STAGES.map(() => ({ status: "pending", elapsed: 0 }))
  );
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    let timeouts: ReturnType<typeof setTimeout>[] = [];
    let running = true;

    const runCycle = () => {
      if (!running) return;
      setStages(STAGES.map(() => ({ status: "pending", elapsed: 0 })));
      let cumulativeDelay = 600;
      STAGES.forEach((stage, i) => {
        const startDelay = cumulativeDelay;
        const endDelay = cumulativeDelay + stage.duration;
        cumulativeDelay = endDelay;
        timeouts.push(setTimeout(() => {
          if (!running) return;
          setStages((prev) => { const next = [...prev]; next[i] = { status: "running", elapsed: 0 }; return next; });
        }, startDelay));
        timeouts.push(setTimeout(() => {
          if (!running) return;
          setStages((prev) => { const next = [...prev]; next[i] = { status: "done", elapsed: Math.round(stage.duration / 1000) }; return next; });
        }, endDelay));
      });
      timeouts.push(setTimeout(() => { if (!running) return; setCycle((c) => c + 1); }, cumulativeDelay + 3000));
    };

    runCycle();
    return () => { running = false; timeouts.forEach(clearTimeout); };
  }, [cycle]);

  const allDone = stages.every((s) => s.status === "done");

  const statusIcon = (s: StageStatus) => {
    if (s === "done") return <span style={{ color: "#7da882" }}>✓</span>;
    if (s === "running") return <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ background: "#c4a248" }} />;
    return <span style={{ color: "#4a3a28" }}>○</span>;
  };

  return (
    <div
      className="fixed bottom-6 left-6 z-50 w-52 rounded-xl font-mono text-xs"
      style={{
        background: "rgba(28,24,16,0.95)",
        border: "1px solid rgba(196,162,72,0.18)",
        backdropFilter: "blur(16px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      <div
        className="flex items-center justify-between px-3 py-2 cursor-pointer select-none"
        style={{ borderBottom: collapsed ? "none" : "1px solid rgba(196,162,72,0.1)" }}
        onClick={() => setCollapsed((c) => !c)}
      >
        <div className="flex items-center gap-2">
          <Zap size={11} style={{ color: "#c4a248" }} />
          <span style={{ color: "#a89068" }}>PIPELINE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: allDone ? "#7da882" : "#c4a248" }}>
            ● {allDone ? "success" : "running"}
          </span>
          {collapsed
            ? <ChevronUp size={11} style={{ color: "#6a5840" }} />
            : <ChevronDown size={11} style={{ color: "#6a5840" }} />}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div key="body"
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3 py-2 space-y-1.5">
              <p style={{ color: "#4a3a28", fontSize: "10px" }} className="mb-2">kushal/portfolio</p>
              {STAGES.map((stage, i) => (
                <div key={stage.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 flex items-center justify-center">{statusIcon(stages[i].status)}</span>
                    <span style={{ color: stages[i].status === "pending" ? "#4a3a28" : "#ede4d0" }}>
                      {stage.name}
                    </span>
                  </div>
                  <span style={{ color: "#6a5840" }}>
                    {stages[i].status === "done" ? `${stages[i].elapsed}s` : stages[i].status === "running" ? "..." : ""}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
