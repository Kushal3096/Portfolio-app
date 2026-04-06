"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Heart, MessageCircle, Repeat2, Clock } from "lucide-react";
import { BLOG_POSTS, getCategoryClass } from "@/lib/blog";

const ENGAGEMENT = [
  { replies: 4, reposts: 14, likes: 47 },
  { replies: 7, reposts: 28, likes: 89 },
  { replies: 3, reposts: 9, likes: 31 },
];

function relativeDate(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return "today";
  if (days < 7) return days + "d";
  if (days < 30) return Math.floor(days / 7) + "w";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function Blog() {
  const latest = [...BLOG_POSTS]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section id="blog" className="py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <p className="font-mono text-xs mb-3" style={{ color: "#c07840", letterSpacing: "0.2em" }}>WRITING</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-3" style={{ color: "#ede4d0" }}>
            Thinking out loud
          </h2>
          <p className="text-sm" style={{ color: "#6a5840" }}>
            Notes on tech, AI, cloud infrastructure, and how software connects to the world.
          </p>
        </motion.div>

        <div className="rounded-2xl overflow-hidden mb-6" style={{ border: "1px solid rgba(196,162,72,0.12)" }}>
          {latest.map((post, i) => (
            <motion.div key={post.slug}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}
            >
              <Link href={"/blog/" + post.slug} className="block group">
                <div
                  className="px-5 py-4 transition-colors"
                  style={{
                    borderBottom: i < latest.length - 1 ? "1px solid rgba(196,162,72,0.08)" : "none",
                    background: "rgba(255,255,255,0.015)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.015)")}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold font-mono shrink-0"
                      style={{ background: "rgba(192,120,64,0.1)", color: "#c07840", border: "1px solid rgba(192,120,64,0.22)" }}
                    >K</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold" style={{ color: "#ede4d0" }}>Kushal Sai Vema</span>
                        <span className="text-xs font-mono" style={{ color: "#4a3a28" }}>@kushalsai</span>
                        <span style={{ color: "#3a2a18" }}>·</span>
                        <span className="text-xs font-mono" style={{ color: "#4a3a28" }}>{relativeDate(post.date)}</span>
                      </div>
                    </div>
                    <span className={"px-2 py-0.5 rounded-md text-xs font-mono shrink-0 " + getCategoryClass(post.category)}>
                      {post.category}
                    </span>
                  </div>

                  <div className="pl-12">
                    <p className="text-sm font-semibold mb-1 leading-snug" style={{ color: "#ede4d0" }}>{post.title}</p>
                    <p className="text-sm leading-relaxed mb-3 line-clamp-2" style={{ color: "#6a5840" }}>{post.excerpt}</p>

                    <div className="flex items-center gap-5">
                      <span className="flex items-center gap-1.5 text-xs font-mono" style={{ color: "#3a2a18" }}>
                        <MessageCircle size={13} />{ENGAGEMENT[i].replies}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-mono" style={{ color: "#3a2a18" }}>
                        <Repeat2 size={13} />{ENGAGEMENT[i].reposts}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-mono" style={{ color: "#3a2a18" }}>
                        <Heart size={13} />{ENGAGEMENT[i].likes}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-mono ml-auto" style={{ color: "#4a3a28" }}>
                        <Clock size={11} />{post.readTime}m read
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.25 }}>
          <Link href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{ background: "rgba(192,120,64,0.08)", border: "1px solid rgba(192,120,64,0.22)", color: "#c07840" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.15)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(192,120,64,0.08)")}
          >
            View all {BLOG_POSTS.length} posts <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
