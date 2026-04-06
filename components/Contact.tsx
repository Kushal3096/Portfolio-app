"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, GitBranch, Link2, Copy, CalendarDays } from "lucide-react";
import { PERSONAL } from "@/lib/data";
import Toast from "./Toast";

export default function Contact() {
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMsg(label + " copied!");
      setToastVisible(true);
    });
  };

  const links = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: PERSONAL.email,
      href: "mailto:" + PERSONAL.email,
      copyable: true,
      color: "#c07840",
      bg: "rgba(192,120,64,0.08)",
      border: "rgba(192,120,64,0.18)",
    },
    {
      icon: <Phone size={18} />,
      label: "Phone",
      value: PERSONAL.phone,
      href: "tel:" + PERSONAL.phone,
      copyable: true,
      color: "#7da882",
      bg: "rgba(125,168,130,0.08)",
      border: "rgba(125,168,130,0.18)",
    },
    {
      icon: <Link2 size={18} />,
      label: "LinkedIn",
      value: "kushal-sai-3096vks",
      href: PERSONAL.linkedin,
      copyable: false,
      color: "#c4a248",
      bg: "rgba(196,162,72,0.08)",
      border: "rgba(196,162,72,0.18)",
    },
    {
      icon: <GitBranch size={18} />,
      label: "GitHub",
      value: "Kushal3096",
      href: PERSONAL.github,
      copyable: false,
      color: "#ede4d0",
      bg: "rgba(255,255,255,0.04)",
      border: "rgba(255,255,255,0.08)",
    },
  ];

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-12"
        >
          <p className="font-mono text-xs mb-3" style={{ color: "#c07840", letterSpacing: "0.2em" }}>CONTACT</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4" style={{ color: "#ede4d0" }}>
            Let&apos;s connect
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "#6a5840", maxWidth: "480px" }}>
            Whether you have an opportunity, a question, or just want to talk shop — I&apos;m always up for a good conversation.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {links.map((link, i) => (
            <motion.div key={link.label}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="flex items-center justify-between p-4 rounded-xl transition-all group"
              style={{ background: link.bg, border: "1px solid " + link.border }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = link.color + "44")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = link.border)}
            >
              <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer" className="flex items-center gap-3 flex-1 min-w-0"
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: link.bg, color: link.color, border: "1px solid " + link.border }}
                >{link.icon}</div>
                <div className="min-w-0">
                  <p className="text-xs font-mono mb-0.5" style={{ color: "#6a5840" }}>{link.label}</p>
                  <p className="text-sm font-medium truncate" style={{ color: "#ede4d0" }}>{link.value}</p>
                </div>
              </a>
              {link.copyable && (
                <button onClick={() => copyToClipboard(link.value, link.label)}
                  className="p-2 rounded-lg ml-2 transition-all opacity-50 hover:opacity-100"
                  style={{ color: link.color }} title={"Copy " + link.label}
                ><Copy size={14} /></button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Book a call */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="rounded-2xl p-6 text-center"
          style={{ background: "rgba(196,162,72,0.05)", border: "1px solid rgba(196,162,72,0.15)" }}
        >
          <p className="text-sm font-semibold mb-1" style={{ color: "#ede4d0" }}>Prefer a quick call?</p>
          <p className="text-xs mb-4" style={{ color: "#6a5840" }}>
            Book a 30-minute slot on Google Calendar — no back-and-forth.
          </p>
          <a href={PERSONAL.googleCalendarLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{ background: "rgba(66,133,244,0.12)", border: "1px solid rgba(66,133,244,0.3)", color: "#6eaaff" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(66,133,244,0.22)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(66,133,244,0.12)")}
          ><CalendarDays size={15} /> Schedule on Google Calendar</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.5 }}
          className="mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(196,162,72,0.1)" }}
        >
          <p className="font-mono text-xs" style={{ color: "#4a3a28" }}>© 2026 Kushal Sai Vema</p>
          <p className="font-mono text-xs gradient-text-sage font-semibold">Always building. Always shipping.</p>
          <p className="font-mono text-xs" style={{ color: "#2a2018" }}>¯\_(ツ)_/¯</p>
        </motion.div>
      </div>

      <Toast message={toastMsg} visible={toastVisible} onHide={() => setToastVisible(false)} />
    </section>
  );
}
