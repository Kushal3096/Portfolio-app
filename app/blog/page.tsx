"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Repeat2, MessageCircle, Bookmark, Clock } from "lucide-react";
import { BLOG_POSTS, BLOG_CATEGORIES, getCategoryClass } from "@/lib/blog";

const ENGAGEMENT_TABLE = [
  { replies: 4,  reposts: 14,  likes: 47  },
  { replies: 7,  reposts: 28,  likes: 89  },
  { replies: 3,  reposts: 9,   likes: 31  },
  { replies: 11, reposts: 31,  likes: 124 },
  { replies: 5,  reposts: 17,  likes: 52  },
  { replies: 8,  reposts: 22,  likes: 73  },
  { replies: 2,  reposts: 6,   likes: 18  },
  { replies: 9,  reposts: 35,  likes: 108 },
  { replies: 6,  reposts: 19,  likes: 61  },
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
      <div className="max-w-[620px] mx-auto">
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
          <div className="flex items-start justify-between mb-3">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold font-mono font-display"
              style={{ background: "rgba(192,120,64,0.12)", color: "#c07840", border: "2px solid rgba(192,120,64,0.3)" }}
            >K</div>
          </div>
          <div className="mb-1">
            <span className="text-lg font-bold font-display mr-2" style={{ color: "#ede4d0" }}>Kushal Sai Vema</span>
            <span className="text-sm font-mono" style={{ color: "#4a3a28" }}>@kushalsai</span>
          </div>
          <p className="text-sm mb-3" style={{ color: "#a89068" }}>Software Engineer · Full-Stack · Cloud · DevOps · AI · Seattle, WA</p>
          <p className="text-sm" style={{ color: "#6a5840" }}>Notes on tech, AI, cloud infrastructure, and how software connects to the world.</p>
        </div>

        {/* Category tabs */}
        <div className="flex overflow-x-auto px-4 py-0 gap-0"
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

        {/* Feed */}
        <div>
          {sorted.map((post, i) => {
            const eng = ENGAGEMENT_TABLE[i % ENGAGEMENT_TABLE.length];
            return (
              <Link key={post.slug} href={"/blog/" + post.slug} className="block group">
                <article
                  className="px-4 py-4 transition-colors"
                  style={{ borderBottom: "1px solid rgba(196,162,72,0.07)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.03)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <div className="flex gap-3">
                    <div className="shrink-0">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-mono"
                        style={{ background: "rgba(192,120,64,0.1)", color: "#c07840", border: "1px solid rgba(192,120,64,0.22)" }}
                      >K</div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap mb-1">
                        <span className="text-sm font-semibold" style={{ color: "#ede4d0" }}>Kushal Sai Vema</span>
                        <span className="text-xs font-mono" style={{ color: "#4a3a28" }}>@kushalsai</span>
                        <span style={{ color: "#3a2a18" }}>·</span>
                        <span className="text-xs font-mono" style={{ color: "#4a3a28" }}>{relativeDate(post.date)}</span>
                      </div>

                      <p className="text-sm font-semibold leading-snug mb-2" style={{ color: "#ede4d0" }}>{post.title}</p>
                      <p className="text-sm leading-relaxed mb-3" style={{ color: "#6a5840" }}>{post.excerpt}</p>

                      <div className="flex items-center gap-2 mb-3">
                        <span className={"px-2 py-0.5 rounded-md text-xs font-mono " + getCategoryClass(post.category)}>
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-mono" style={{ color: "#4a3a28" }}>
                          <Clock size={10} />{post.readTime} min read
                        </span>
                      </div>

                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {post.tags.map((tag) => (
                            <span key={tag} className="text-xs font-mono" style={{ color: "#7a5a3a" }}>#{tag}</span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-6 mt-1">
                        <button className="flex items-center gap-1.5 text-xs font-mono transition-colors" style={{ color: "#3a2a18" }}
                          onClick={(e) => e.preventDefault()}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#6eaaff")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#3a2a18")}
                        ><MessageCircle size={15} />{eng.replies}</button>
                        <button className="flex items-center gap-1.5 text-xs font-mono transition-colors" style={{ color: "#3a2a18" }}
                          onClick={(e) => e.preventDefault()}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#7da882")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#3a2a18")}
                        ><Repeat2 size={15} />{eng.reposts}</button>
                        <button className="flex items-center gap-1.5 text-xs font-mono transition-colors" style={{ color: "#3a2a18" }}
                          onClick={(e) => e.preventDefault()}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#c07840")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#3a2a18")}
                        ><Heart size={15} />{eng.likes}</button>
                        <button className="flex items-center gap-1.5 text-xs font-mono transition-colors ml-auto" style={{ color: "#3a2a18" }}
                          onClick={(e) => e.preventDefault()}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#c4a248")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#3a2a18")}
                        ><Bookmark size={15} /></button>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>

        <div className="px-4 py-8 text-center">
          <p className="text-xs font-mono" style={{ color: "#2a1e10" }}>· end of feed ·</p>
        </div>
      </div>
    </main>
  );
}
