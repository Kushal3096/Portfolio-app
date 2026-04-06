"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  // Lock scroll for the entire duration of the overlay
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    // Fake progress to 90%, then complete on window.load
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) { clearInterval(interval); return 90; }
        return p + 6;
      });
    }, 30);

    const finish = () => {
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => {
        document.body.style.overflow = "";
        setVisible(false);
      }, 180);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      const fallback = setTimeout(finish, 1500);
      return () => {
        clearInterval(interval);
        window.removeEventListener("load", finish);
        clearTimeout(fallback);
      };
    }
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#0e0b07" }}
        >
          {/* Warm radial glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(192,120,64,0.1) 0%, rgba(196,162,72,0.04) 40%, transparent 70%)" }}
          />

          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 relative"
          >
            {/* Outer glow ring */}
            <div className="absolute -inset-3 rounded-3xl opacity-20"
              style={{ background: "linear-gradient(135deg, rgba(192,120,64,0.5), rgba(196,162,72,0.4))", filter: "blur(12px)", zIndex: -1 }}
            />
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold font-mono"
              style={{
                background: "rgba(192,120,64,0.1)",
                border: "1px solid rgba(192,120,64,0.4)",
                color: "#c07840",
                boxShadow: "0 0 32px rgba(192,120,64,0.2), inset 0 1px 0 rgba(196,162,72,0.15)",
              }}
            >
              KSV
            </div>
          </motion.div>

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.28, ease: "easeOut" }}
            className="text-sm font-mono mb-6"
            style={{ color: "#a89068", letterSpacing: "0.25em" }}
          >
            Kushal Sai Vema
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 h-px rounded-full overflow-hidden"
            style={{ background: "rgba(196,162,72,0.12)" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #c07840, #c4a248)",
                width: `${progress}%`,
                transition: "width 30ms linear",
                boxShadow: "0 0 6px rgba(192,120,64,0.5)",
              }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.22 }}
            className="mt-3 text-xs font-mono"
            style={{ color: "rgba(106,88,64,0.55)", letterSpacing: "0.1em" }}
          >
            loading...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
