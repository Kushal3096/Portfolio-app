"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog";

const WRAP_GRADIENTS = [
  { bg: "linear-gradient(135deg, #1a0800 0%, #8b3515 50%, #c4622d 100%)", label: "#f5c4a8" },   // terracotta
  { bg: "linear-gradient(135deg, #041a08 0%, #2d6b3a 50%, #5ea870 100%)", label: "#b0e8c0" },   // forest
  { bg: "linear-gradient(135deg, #1a1200 0%, #8a6210 50%, #c4a248 100%)", label: "#f0d890" },   // amber
  { bg: "linear-gradient(135deg, #160010 0%, #6a1535 50%, #a83860 100%)", label: "#f0b0cc" },   // wine
  { bg: "linear-gradient(135deg, #0d1000 0%, #485810 50%, #7e9030 100%)", label: "#cce080" },   // olive
  { bg: "linear-gradient(135deg, #180800 0%, #7a3818 50%, #b86838 100%)", label: "#f4c090" },   // cinnamon
  { bg: "linear-gradient(135deg, #050f05 0%, #2a4a20 50%, #4a7a38 100%)", label: "#a8d898" },   // moss
  { bg: "linear-gradient(135deg, #181000 0%, #7a5a00 50%, #b08820 100%)", label: "#e8d080" },   // ochre
  { bg: "linear-gradient(135deg, #0a0810 0%, #3a2858 50%, #684888 100%)", label: "#d0b8f0" },   // dusk/mineral
  { bg: "linear-gradient(135deg, #100500 0%, #5a2010 50%, #9a4828 100%)", label: "#e0a888" },   // sienna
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
    .slice(0, 4);

  return (
    <section id="blog" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <p className="font-mono text-xs mb-3" style={{ color: "#c07840", letterSpacing: "0.2em" }}>WRITING</p>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-3" style={{ color: "#ede4d0" }}>
            Thinking out loud
          </h2>
          <p className="text-sm" style={{ color: "#6a5840" }}>
            Notes on tech, AI, cloud infrastructure, and how software connects to the world.
          </p>
        </motion.div>

        {/* 2x2 grid on desktop, 1 col on mobile */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {latest.map((post, i) => {
            const g = WRAP_GRADIENTS[i % WRAP_GRADIENTS.length];
            return (
              <motion.div key={post.slug}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="h-full"
              >
                <Link href={"/blog/" + post.slug} className="block h-full group">
                  <div
                    className="relative h-full min-h-[210px] rounded-2xl p-5 flex flex-col overflow-hidden transition-transform duration-200 group-hover:scale-[1.02]"
                    style={{ background: g.bg }}
                  >
                    {/* Grain */}
                    <div className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                        opacity: 0.07,
                      }}
                    />
                    <div className="relative flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full"
                          style={{ background: "rgba(0,0,0,0.35)", color: g.label }}
                        >{post.category}</span>
                        <span className="flex items-center gap-1 text-xs font-mono" style={{ color: "rgba(255,255,255,0.35)" }}>
                          <Clock size={10} />{post.readTime}m
                        </span>
                      </div>

                      <h3 className="font-bold leading-tight mb-3 flex-1"
                        style={{ color: "#ffffff", fontSize: "clamp(0.88rem, 2vw, 1rem)" }}
                      >{post.title}</h3>

                      <p className="text-xs leading-relaxed line-clamp-3 mb-4"
                        style={{ color: "rgba(255,255,255,0.52)" }}
                      >{post.excerpt}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.28)" }}>
                          {relativeDate(post.date)}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-mono opacity-55 group-hover:opacity-100 transition-opacity"
                          style={{ color: g.label }}
                        >read <ArrowUpRight size={12} /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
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
