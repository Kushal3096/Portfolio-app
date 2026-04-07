"use client";

import { useState, useCallback } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { X, ChevronLeft, ChevronRight, Mail, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL } from "@/lib/data";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const FREE_PAGES = 5;

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function PDFModal({ open, onClose }: Props) {
  const [numPages, setNumPages] = useState<number>(0);
  const [page, setPage] = useState(1);

  const onDocumentLoad = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setPage(1);
  }, []);

  const locked = page > FREE_PAGES;

  const subject = encodeURIComponent("Request: ChillNFlix Full Project Report");
  const body = encodeURIComponent(
    "Hi Kushal,\n\nI viewed the first 5 pages of your ChillNFlix project report on your portfolio and would like access to the full document.\n\nThanks!"
  );
  const mailtoHref = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="pdf-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9000] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
          onClick={onClose}
        >
          <motion.div
            key="pdf-panel"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col"
            style={{
              background: "#1c1810",
              border: "1px solid rgba(196,162,72,0.2)",
              maxHeight: "90vh",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 shrink-0"
              style={{ borderBottom: "1px solid rgba(196,162,72,0.1)" }}
            >
              <div>
                <p className="text-sm font-semibold" style={{ color: "#ede4d0" }}>ChillNFlix — Project Report</p>
                <p className="text-xs font-mono mt-0.5" style={{ color: "#4a3a28" }}>
                  Page {page} of {numPages || "—"} · {FREE_PAGES} pages free
                </p>
              </div>
              <button onClick={onClose} className="p-2 rounded-full transition-colors"
                style={{ color: "#6a5840" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#ede4d0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6a5840")}
              ><X size={18} /></button>
            </div>

            {/* PDF area */}
            <div className="relative overflow-auto flex-1 flex flex-col items-center bg-[#0e0b07] py-4">
              <Document
                file="/chillnflix-report.pdf"
                onLoadSuccess={onDocumentLoad}
                loading={
                  <div className="flex items-center justify-center h-64">
                    <p className="text-xs font-mono animate-pulse" style={{ color: "#4a3a28" }}>loading pdf...</p>
                  </div>
                }
                error={
                  <div className="flex items-center justify-center h-64">
                    <p className="text-xs font-mono" style={{ color: "#c07840" }}>failed to load pdf</p>
                  </div>
                }
              >
                <div className="relative">
                  <Page
                    pageNumber={page}
                    width={Math.min(580, typeof window !== "undefined" ? window.innerWidth - 48 : 580)}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                  />

                  {/* Lock overlay for pages > FREE_PAGES */}
                  {locked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center"
                      style={{ background: "rgba(14,11,7,0.92)", backdropFilter: "blur(8px)" }}
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                        style={{ background: "rgba(192,120,64,0.12)", border: "1px solid rgba(192,120,64,0.3)" }}
                      >
                        <Lock size={20} style={{ color: "#c07840" }} />
                      </div>
                      <p className="text-base font-bold font-display mb-1" style={{ color: "#ede4d0" }}>Full report locked</p>
                      <p className="text-xs font-mono mb-6 text-center px-8" style={{ color: "#6a5840" }}>
                        The first {FREE_PAGES} pages are free to view. Send a quick email to request the full document.
                      </p>
                      <a href={mailtoHref}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
                        style={{ background: "rgba(192,120,64,0.12)", border: "1px solid rgba(192,120,64,0.35)", color: "#c07840" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.22)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.12)")}
                      >
                        <Mail size={14} /> Request full access
                      </a>
                    </div>
                  )}
                </div>
              </Document>
            </div>

            {/* Footer navigation */}
            <div className="flex items-center justify-between px-5 py-3 shrink-0"
              style={{ borderTop: "1px solid rgba(196,162,72,0.1)" }}
            >
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all disabled:opacity-30"
                style={{ color: "#a89068", border: "1px solid rgba(196,162,72,0.15)" }}
                onMouseEnter={(e) => { if (page > 1) e.currentTarget.style.borderColor = "rgba(196,162,72,0.4)"; }}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.15)")}
              ><ChevronLeft size={14} /> Prev</button>

              {/* Page dots */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: Math.min(numPages, 8) }).map((_, i) => {
                  const p = i + 1;
                  const isLocked = p > FREE_PAGES;
                  return (
                    <button key={p}
                      onClick={() => setPage(p)}
                      className="w-2 h-2 rounded-full transition-all"
                      style={{
                        background: p === page ? "#c07840" : isLocked ? "rgba(100,80,50,0.3)" : "rgba(196,162,72,0.25)",
                        transform: p === page ? "scale(1.3)" : "scale(1)",
                      }}
                    />
                  );
                })}
                {numPages > 8 && <span className="text-xs font-mono" style={{ color: "#4a3a28" }}>…</span>}
              </div>

              <button
                onClick={() => setPage((p) => Math.min(numPages, p + 1))}
                disabled={page >= numPages}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all disabled:opacity-30"
                style={{ color: "#a89068", border: "1px solid rgba(196,162,72,0.15)" }}
                onMouseEnter={(e) => { if (page < numPages) e.currentTarget.style.borderColor = "rgba(196,162,72,0.4)"; }}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(196,162,72,0.15)")}
              >Next <ChevronRight size={14} /></button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
