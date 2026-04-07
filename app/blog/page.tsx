"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/lib/blog";

const WRAP_GRADIENTS = [
  { bg: "linear-gradient(135deg, #1a0a00 0%, #7a3010 55%, #c07840 100%)", label: "#f0c090" },
  { bg: "linear-gradient(135deg, #041a08 0%, #2d6b3a 55%, #7da882 100%)", label: "#b8e8c0" },
  { bg: "linear-gradient(135deg, #1a1200 0%, #8a6210 55%, #c4a248 100%)", label: "#f0d890" },
  { bg: "linear-gradient(135deg, #180800 0%, #8b3a10 55%, #d4784a 100%)", label: "#f4c0a0" },
  { bg: "linear-gradient(135deg, #040f08 0%, #1e4a28 55%, #4a8a5a 100%)", label: "#a8d8b0" },
  { bg: "linear-gradient(135deg, #150a00 0%, #6b3810 55%, #a06030 100%)", label: "#e0b090" },
  { bg: "linear-gradient(135deg, #1a1000 0%, #7a5a20 55%, #b89050 100%)", label: "#e8d0a0" },
];

function relativeDate(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return "today";
  if (days < 7) return days + "d";
  if (days < 30) return Math.floor(days / 7) + "w";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const sorted = [...BLOG_POSTS]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .filter((p) => activeCategory === "All" || p.category === activeCategory);

  return (
    <main className="min-h-screen gradient-mesh">
      <div className="max-w-[680px] mx-auto">
        {/* Sticky header */}
        <div className="sticky top-0 z-10 px-4 py-3 flex items-center gap-4"
          style={{ background: "rgba(14,11,7,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(196,162,72,0.1)" }}
        >
          <Link href="/" className="p-2 rounded-full transition-colors" style={{ color: "#a89068" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#ede4d0")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#a89068")}
          ><ArrowLeft size={18} /></Link>
          <div>
            <h1 className="text-base font-bold font-display" style={{ color: "#ede4d0" }}>Kushal Sai Vema</h1>
            <p className="text-xs font-mono" style={{ color: "#4a3a28" }}>{BLOG_POSTS.length} posts</p>
          </div>
        </div>

        {/* Profile */}
        <div className="px-4 pt-6 pb-4" style={{ borderBottom: "1px solid rgba(196,162,72,0.1)" }}>
          <div className="mb-3">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold font-mono"
              style={{ background: "rgba(192,120,64,0.12)", color: "#c07840", border: "2px solid rgba(192,120,64,0.3)" }}
            >K</div>
          </div>
          <div className="mb-1">
            <span className="text-lg font-bold font-display mr-2" style={{ color: "#ede4d0" }}>Kushal Sai Vema</span>
            <span className="text-sm font-mono" style={{ color: "#4a3a28" }}>@kushalsai</span>
          </div>
          <p className="text-sm mb-2" style={{ color: "#a89068" }}>Software Engineer · Full-Stack · Cloud · DevOps · AI · Seattle, WA</p>
          <p className="text-sm" style={{ color: "#6a5840" }}>Notes on tech, AI, cloud infrastructure, and how software connects to the world.</p>
        </div>

        {/* Category tabs */}
        <div className="flex overflow-x-auto px-4 gap-0"
          style={{ borderBottom: "1px solid rgba(196,162,72,0.1)" }}
        >
          {BLOG_CATEGORIES.map((cat) => (
            <button key={cat}
              onClick={() => setActiveCategory(cat)}
              className="shrink-0 px-4 py-3 text-sm font-medium transition-colors relative"
              style={{ color: activeCategory === cat ? "#ede4d0" : "#4a3a28" }}
            >
              {cat}
              {activeCategory === cat && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t" style={{ background: "#c07840" }} />
              )}
            </button>
          ))}
        </div>

        {/* Feed — Spotify Wrapped cards, earthy tones */}
        <div className="px-4 py-6 grid gap-4">
          {sorted.map((post, i) => {
            const g = WRAP_GRADIENTS[i % WRAP_GRADIENTS.length];
            return (
              <Link key={post.slug} href={"/blog/" + post.slug} className="block group">
                <div
                  className="relative rounded-2xl p-5 overflow-hidden transition-transform duration-200 group-hover:scale-[1.015]"
                  style={{ background: g.bg }}
                >
                  {/* Grain */}
                  <div className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                      opacity: 0.06,
                    }}
                  />

                  <div className="relative">
                    {/* Top row */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-full"
                        style={{ background: "rgba(0,0,0,0.3)", color: g.label }}
                      >{post.category}</span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-xs font-mono" style={{ color: "rgba(255,255,255,0.35)" }}>
                          <Clock size={10} />{post.readTime} min
                        </span>
                        <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.25)" }}>
                          {relativeDate(post.date)}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold leading-snug mb-2" style={{ color: "#ffffff", fontSize: "1rem" }}>
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm leading-relaxed line-clamp-2 mb-3" style={{ color: "rgba(255,255,255,0.55)" }}>
                      {post.excerpt}
                    </p>

                    {/* Footer: tags + read link */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>#{tag}</span>
                        ))}
                      </div>
                      <span className="flex items-center gap-1 text-xs font-mono opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{ color: g.label }}
                      >read <ArrowUpRight size={12} /></span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="px-4 py-6 text-center">
          <p className="text-xs font-mono" style={{ color: "#2a1e10" }}>· end of feed ·</p>
        </div>
      </div>
    </main>
  );
}
