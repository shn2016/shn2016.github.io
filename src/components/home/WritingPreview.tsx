import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export function WritingPreview({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="writing">
      <div className="section-heading">
        <h2>Recent writing</h2>
        <Link className="text-link" href="/blog">
          All posts <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link className="post-row" href={`/blog/${post.slug}`}>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="post-title">{post.title}</span>
              <span className="post-category">{post.category}</span>
              <ArrowUpRight size={21} strokeWidth={1.7} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
