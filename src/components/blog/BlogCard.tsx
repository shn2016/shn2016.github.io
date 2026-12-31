import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article>
      <Link className="article-link" href={`/blog/${post.slug}`}>
        <div className="meta-row">
          <span>{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingTime}</span>
        </div>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
        <ArrowUpRight size={24} strokeWidth={1.6} aria-hidden />
      </Link>
    </article>
  );
}
