import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { getBlogPost, BLOG_POSTS, getCategoryClass } from "@/lib/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Kushal Sai Vema`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const paragraphs = post.content.trim().split("\n\n");

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <main className="min-h-screen gradient-mesh px-4 py-20">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-mono mb-12 transition-colors"
          style={{ color: "#64748b" }}
        >
          <ArrowLeft size={14} /> All posts
        </Link>

        {/* Category + meta */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-mono ${getCategoryClass(post.category)}`}>
            {post.category}
          </span>
          <div className="flex items-center gap-1 text-xs font-mono" style={{ color: "#64748b" }}>
            <Clock size={11} /> {post.readTime} min read
          </div>
          <div className="flex items-center gap-1 text-xs font-mono" style={{ color: "#64748b" }}>
            <Calendar size={11} /> {formatDate(post.date)}
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold leading-tight mb-8" style={{ color: "#f8fafc" }}>
          {post.title}
        </h1>

        {/* Divider */}
        <div className="mb-10 h-px" style={{ background: "linear-gradient(90deg, rgba(0,229,255,0.3), transparent)" }} />

        {/* Content */}
        <article className="space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-base leading-relaxed" style={{ color: "#94a3b8" }}>
              {p}
            </p>
          ))}
        </article>

        {/* Tags */}
        <div className="mt-12 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg text-xs font-mono"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#64748b",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Back */}
        <div className="mt-16 pt-8" style={{ borderTop: "1px solid rgba(0,229,255,0.08)" }}>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-mono transition-colors"
            style={{ color: "#00e5ff" }}
          >
            <ArrowLeft size={14} /> Back to all posts
          </Link>
        </div>
      </div>
    </main>
  );
}
