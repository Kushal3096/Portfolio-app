"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ResumeModal from "./ResumeModal";

const LINKS = [
  { label: "About", href: "#hero", page: false },
  { label: "Experience", href: "#experience", page: false },
  { label: "Projects", href: "#projects", page: false },
  { label: "Skills", href: "#skills", page: false },
  { label: "Blog", href: "/blog", page: true },
  { label: "Contact", href: "#contact", page: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = LINKS.filter((l) => !l.page).map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        className="fixed top-2 left-0 right-0 z-50 flex justify-center px-4"
        style={{ paddingTop: "10px" }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.5 }}
          className="flex items-center gap-1 px-4 py-2.5 rounded-2xl"
          style={{
            background: scrolled ? "rgba(18,14,9,0.96)" : "rgba(18,14,9,0.65)",
            border: "1px solid rgba(196,162,72,0.15)",
            backdropFilter: "blur(16px)",
            transition: "background 0.3s",
            maxWidth: "720px",
            width: "100%",
          }}
        >
          {/* Brand */}
          <div className="flex items-center gap-2 mr-4">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono"
              style={{
                background: "rgba(192,120,64,0.12)",
                color: "#c07840",
                border: "1px solid rgba(192,120,64,0.25)",
              }}
            >
              K
            </div>
            {/* Open to work badge */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full"
              style={{ background: "rgba(90,128,96,0.15)", border: "1px solid rgba(90,128,96,0.3)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#6aa870" }} />
              <span className="text-xs font-mono" style={{ color: "#7da882" }}>Open to work</span>
            </div>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 flex-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3 py-1.5 rounded-lg text-sm transition-colors"
                style={{ color: active === link.href.slice(1) ? "#c07840" : "#a89068" }}
                onClick={link.page ? undefined : (e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {active === link.href.slice(1) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: "rgba(192,120,64,0.1)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Resume button */}
          <button
            onClick={() => setResumeOpen(true)}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ml-auto transition-all"
            style={{
              background: "rgba(192,120,64,0.1)",
              border: "1px solid rgba(192,120,64,0.28)",
              color: "#c07840",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(192,120,64,0.18)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(192,120,64,0.1)"; }}
          >
            Resume
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden ml-auto"
            style={{ color: "#a89068" }}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed top-20 left-4 right-4 z-40 rounded-2xl p-4"
            style={{
              background: "rgba(18,14,9,0.98)",
              border: "1px solid rgba(196,162,72,0.18)",
              backdropFilter: "blur(16px)",
            }}
          >
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex items-center px-3 py-3 rounded-lg text-sm transition-colors"
                style={{ color: active === link.href.slice(1) ? "#c07840" : "#a89068" }}
                onClick={link.page ? () => setMenuOpen(false) : (e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  setMenuOpen(false);
                }}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 mt-2" style={{ borderTop: "1px solid rgba(196,162,72,0.1)" }}>
              <button
                onClick={() => { setResumeOpen(true); setMenuOpen(false); }}
                className="w-full py-2.5 rounded-lg text-sm font-medium"
                style={{
                  background: "rgba(192,120,64,0.1)",
                  color: "#c07840",
                  border: "1px solid rgba(192,120,64,0.25)",
                }}
              >
                View Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
