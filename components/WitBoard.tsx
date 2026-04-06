"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dices, X } from "lucide-react";

const THOUGHTS = [
  {
    text: "Fixed a prod incident at 2am. Root cause: a timezone offset in a config file no one had touched in two years. Still think about it.",
    tag: "on debugging",
  },
  {
    text: "My first public app got DDoS'd within a week of launch. I chose to see it as a compliment.",
    tag: "on milestones",
  },
  {
    text: "Go is my favourite language. The constraint is the point — it makes you think before you type.",
    tag: "on craft",
  },
  {
    text: "Good infrastructure should be boring. If you're excited about your prod system, it's probably about to page you.",
    tag: "on philosophy",
  },
  {
    text: "I've deployed across three cloud providers in a single sprint. That week actually defined 'cloud-agnostic' for me.",
    tag: "on experience",
  },
  {
    text: "My terminal prompt hasn't changed in three years. Some decisions deserve permanence.",
    tag: "on consistency",
  },
  {
    text: "The best code review I ever received had zero comments. I still have the screenshot somewhere.",
    tag: "on craft",
  },
  {
    text: "I keep a file called notes-on-notes.md. It will never be committed. Not because it's secretive — I just like having one thing that's entirely mine.",
    tag: "on honesty",
  },
];

export default function WitBoard() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(new Set([0]));

  const roll = (e: React.MouseEvent) => {
    e.stopPropagation();
    let next = idx;
    while (next === idx) next = Math.floor(Math.random() * THOUGHTS.length);
    setIdx(next);
    setSeen((prev) => new Set([...prev, next]));
  };

  return (
    <div className="fixed bottom-6 right-6 z-[400]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-14 right-0 w-72 rounded-2xl p-5"
            style={{
              background: "#1c1810",
              border: "1px solid rgba(196,162,72,0.28)",
              boxShadow: "0 20px 56px rgba(0,0,0,0.55), 0 0 0 1px rgba(196,162,72,0.06)",
            }}
          >
            <p
              className="font-mono text-xs mb-3 tracking-widest"
              style={{ color: "#c4a248" }}
            >
              {THOUGHTS[idx].tag.toUpperCase()}
            </p>

            <p
              className="text-sm leading-relaxed mb-5 font-display"
              style={{ color: "#ede4d0", fontStyle: "italic" }}
            >
              &ldquo;{THOUGHTS[idx].text}&rdquo;
            </p>

            <div className="flex items-center justify-between">
              <span className="text-xs font-mono" style={{ color: "#4a3a28" }}>
                {seen.size} / {THOUGHTS.length} thoughts
              </span>
              <button
                onClick={roll}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
                style={{
                  background: "rgba(196,162,72,0.1)",
                  border: "1px solid rgba(196,162,72,0.25)",
                  color: "#c4a248",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(196,162,72,0.18)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(196,162,72,0.1)")}
              >
                <Dices size={12} />
                roll another
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((o) => !o)}
        className="w-11 h-11 rounded-full flex items-center justify-center"
        style={{
          background: open ? "#c07840" : "#1c1810",
          border: `1px solid ${open ? "rgba(192,120,64,0.6)" : "rgba(196,162,72,0.28)"}`,
          boxShadow: open
            ? "0 0 24px rgba(192,120,64,0.35)"
            : "0 4px 20px rgba(0,0,0,0.45)",
          color: open ? "#ede4d0" : "#c4a248",
          transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s, color 0.2s",
        }}
        title={open ? "Close" : "Roll a thought"}
      >
        {open ? <X size={16} /> : <Dices size={18} />}
      </motion.button>
    </div>
  );
}
