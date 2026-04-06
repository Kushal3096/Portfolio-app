"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SEQUENCE = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a",
];

const CHARS = "GoReactTerraformAWSPythonK8sDockerGrafanaKubectl01</>{}[]#!@$%".split("");

export default function KonamiCode() {
  const [active, setActive] = useState(false);
  const [showMsg, setShowMsg] = useState(false);
  const keyBuffer = useRef<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const dropsRef = useRef<number[]>([]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      keyBuffer.current.push(e.key);
      if (keyBuffer.current.length > SEQUENCE.length) {
        keyBuffer.current.shift();
      }
      if (keyBuffer.current.join(",") === SEQUENCE.join(",")) {
        setActive(true);
        setTimeout(() => setShowMsg(true), 800);
        keyBuffer.current = [];
      }
      if (e.key === "Escape") {
        setActive(false);
        setShowMsg(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!active) {
      cancelAnimationFrame(animRef.current);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / 16);
      dropsRef.current = Array(cols).fill(1);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.fillStyle = "rgba(5,8,20,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00e5ff";
      ctx.font = "14px JetBrains Mono, monospace";
      dropsRef.current.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillText(char, i * 16, y * 16);
        if (y * 16 > canvas.height && Math.random() > 0.975) {
          dropsRef.current[i] = 0;
        }
        dropsRef.current[i]++;
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9998] flex items-end justify-center pb-20"
          onClick={() => { setActive(false); setShowMsg(false); }}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0"
            style={{ opacity: 0.85 }}
          />

          <AnimatePresence>
            {showMsg && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="relative z-10 text-center px-8 py-6 rounded-2xl"
                style={{
                  background: "rgba(5,8,20,0.85)",
                  border: "1px solid rgba(0,229,255,0.4)",
                  backdropFilter: "blur(16px)",
                }}
              >
                <p className="font-mono text-2xl font-bold mb-2" style={{ color: "#00e5ff" }}>
                  You found it.
                </p>
                <p className="font-mono text-lg" style={{ color: "#f8fafc" }}>
                  Now hire me. 👀
                </p>
                <p className="font-mono text-xs mt-3" style={{ color: "#94a3b8" }}>
                  Press ESC or click anywhere to exit
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
