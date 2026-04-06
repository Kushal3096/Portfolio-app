"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, Send, ExternalLink } from "lucide-react";
import { PERSONAL } from "@/lib/data";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const subject = encodeURIComponent(
      `Resume request from ${form.name}${form.company ? ` at ${form.company}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Kushal,\n\nI'd like to request your resume.\n\nName: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "N/A"}\nRole / Context: ${form.role || "N/A"}\n\nThanks!`
    );
    window.open(`mailto:${PERSONAL.email}?subject=${subject}&body=${body}`, "_blank");
    setStatus("success");
  };

  const reset = () => {
    setForm({ name: "", email: "", company: "", role: "" });
    setStatus("idle");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[500] flex items-center justify-center p-4"
          style={{ background: "rgba(5,8,20,0.85)", backdropFilter: "blur(8px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) reset(); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-md rounded-2xl p-6"
            style={{
              background: "#0d1526",
              border: "1px solid rgba(0,229,255,0.2)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(0,229,255,0.1)", border: "1px solid rgba(0,229,255,0.2)" }}
                >
                  <FileText size={16} style={{ color: "#00e5ff" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm" style={{ color: "#f8fafc" }}>
                    Request Resume
                  </h3>
                  <p className="text-xs" style={{ color: "#64748b" }}>
                    I&apos;ll be notified of your request
                  </p>
                </div>
              </div>
              <button onClick={reset} style={{ color: "#64748b" }} className="hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {status === "success" ? (
              <div className="text-center py-8">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}
                >
                  <span className="text-2xl">✓</span>
                </div>
                <p className="font-semibold mb-1" style={{ color: "#f8fafc" }}>Request received!</p>
                <p className="text-sm mb-6" style={{ color: "#94a3b8" }}>
                  You can also view the resume directly:
                </p>
                <a
                  href={PERSONAL.resumeDriveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: "rgba(0,229,255,0.1)",
                    border: "1px solid rgba(0,229,255,0.3)",
                    color: "#00e5ff",
                  }}
                >
                  <ExternalLink size={14} />
                  View Resume
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { key: "name", label: "Your Name", placeholder: "Jane Smith", required: true },
                  { key: "email", label: "Email", placeholder: "jane@company.com", required: true, type: "email" },
                  { key: "company", label: "Company", placeholder: "Acme Corp", required: false },
                  { key: "role", label: "Role / Context", placeholder: "Recruiter · Engineering Manager · etc.", required: false },
                ].map(({ key, label, placeholder, required, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "#94a3b8" }}>
                      {label} {required && <span style={{ color: "#00e5ff" }}>*</span>}
                    </label>
                    <input
                      type={type ?? "text"}
                      required={required}
                      placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(0,229,255,0.1)",
                        color: "#f8fafc",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,229,255,0.4)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(0,229,255,0.1)")}
                    />
                  </div>
                ))}

                {status === "error" && (
                  <p className="text-xs" style={{ color: "#f87171" }}>
                    Something went wrong. Email me directly at {PERSONAL.email}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: status === "sending" ? "rgba(0,229,255,0.05)" : "rgba(0,229,255,0.12)",
                    border: "1px solid rgba(0,229,255,0.3)",
                    color: status === "sending" ? "#94a3b8" : "#00e5ff",
                    cursor: status === "sending" ? "not-allowed" : "pointer",
                  }}
                >
                  <Send size={14} />
                  {status === "sending" ? "Sending..." : "Submit Request"}
                </button>

                <p className="text-center text-xs" style={{ color: "#475569" }}>
                  Your info is only used to notify me of the request.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
