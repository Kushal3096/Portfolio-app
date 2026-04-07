"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, Send } from "lucide-react";
import { PERSONAL } from "@/lib/data";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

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
          style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) reset(); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-md rounded-2xl p-6"
            style={{
              background: "#1c1810",
              border: "1px solid rgba(196,162,72,0.2)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(192,120,64,0.1)", border: "1px solid rgba(192,120,64,0.25)" }}
                >
                  <FileText size={16} style={{ color: "#c07840" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm" style={{ color: "#ede4d0" }}>Request Resume</h3>
                  <p className="text-xs" style={{ color: "#4a3a28" }}>I'll be notified of your request</p>
                </div>
              </div>
              <button onClick={reset} className="transition-colors" style={{ color: "#4a3a28" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#ede4d0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4a3a28")}
              ><X size={18} /></button>
            </div>

            {status === "success" ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(125,168,130,0.1)", border: "1px solid rgba(125,168,130,0.3)" }}
                >
                  <span className="text-2xl" style={{ color: "#7da882" }}>✓</span>
                </div>
                <p className="font-semibold mb-2" style={{ color: "#ede4d0" }}>Request sent!</p>
                <p className="text-sm" style={{ color: "#6a5840" }}>
                  I'll get back to you at <span style={{ color: "#c4a248" }}>{form.email}</span> shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { key: "name",    label: "Your Name",      placeholder: "Jane Smith",                         required: true  },
                  { key: "email",   label: "Email",          placeholder: "jane@company.com",                   required: true, type: "email" },
                  { key: "company", label: "Company",        placeholder: "Acme Corp",                          required: false },
                  { key: "role",    label: "Role / Context", placeholder: "Recruiter · Engineering Manager…",   required: false },
                ].map(({ key, label, placeholder, required, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-mono mb-1.5" style={{ color: "#a89068" }}>
                      {label}{required && <span style={{ color: "#c07840" }}> *</span>}
                    </label>
                    <input
                      type={type ?? "text"}
                      required={required}
                      placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(196,162,72,0.15)",
                        color: "#ede4d0",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(192,120,64,0.5)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.15)")}
                    />
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all mt-2"
                  style={{
                    background: "rgba(192,120,64,0.12)",
                    border: "1px solid rgba(192,120,64,0.35)",
                    color: "#c07840",
                    cursor: status === "sending" ? "not-allowed" : "pointer",
                    opacity: status === "sending" ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => { if (status !== "sending") e.currentTarget.style.background = "rgba(192,120,64,0.22)"; }}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.12)")}
                >
                  <Send size={14} />
                  {status === "sending" ? "Opening email…" : "Submit Request"}
                </button>

                <p className="text-center text-xs font-mono" style={{ color: "#3a2a18" }}>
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
