"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function NotFound() {
  const [text, setText] = useState("");
  const msg = `ERROR 404: page not found\n> The route you requested does not exist.\n> Try: cd /home/kushal/portfolio`;

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setText(msg.slice(0, i));
      i++;
      if (i > msg.length) clearInterval(t);
    }, 25);
    return () => clearInterval(t);
  }, [msg]);

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#050814" }}
    >
      <div className="text-center max-w-lg">
        {/* Terminal block */}
        <div
          className="rounded-2xl overflow-hidden mb-8"
          style={{ border: "1px solid rgba(239,68,68,0.3)", background: "rgba(13,21,38,0.9)" }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2.5"
            style={{ borderBottom: "1px solid rgba(239,68,68,0.15)", background: "rgba(0,0,0,0.3)" }}
          >
            <div className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#6b7280" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#6b7280" }} />
            <span className="ml-2 text-xs font-mono" style={{ color: "#475569" }}>bash — error</span>
          </div>
          <div className="p-6 font-mono text-sm text-left whitespace-pre-line" style={{ color: "#f87171", minHeight: "100px" }}>
            {text}
            <span className="cursor-blink" style={{ color: "#ef4444" }}>▋</span>
          </div>
        </div>

        <p className="text-sm mb-6" style={{ color: "#64748b" }}>
          Looks like this page got deployed to the wrong cluster.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
          style={{
            background: "rgba(0,229,255,0.1)",
            border: "1px solid rgba(0,229,255,0.3)",
            color: "#00e5ff",
          }}
        >
          ← Back to portfolio
        </Link>
      </div>
    </main>
  );
}
