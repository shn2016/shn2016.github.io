import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { mdxComponents } from "@/components/blog/MDXComponents";
import { getPostBySlug, getPublishedPosts } from "@/lib/blog";
import { absoluteUrl, siteConfig } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || post.draft) {
    return {};
  }

  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      publishedTime: post.date
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || post.draft) {
    notFound();
  }

  return (
    <article className="reading-column post">
      <Link className="text-link" href="/blog">
        <ArrowLeft size={18} aria-hidden /> All writing
      </Link>

      <header>
        <div className="meta-row">
          <span>{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingTime}</span>
        </div>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
      </header>

      <div className="prose-kaig">
        <MDXRemote components={mdxComponents} source={post.content} />
      </div>
      <footer className="flex flex-wrap gap-x-4 gap-y-2 pt-10 text-sm text-soft">
        {post.tags.map((tag) => <span key={tag}>#{tag}</span>)}
      </footer>
    </article>
  );
}
