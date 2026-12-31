"use client";

import { useState } from "react";
import type { BlogPost } from "@/lib/blog";
import { BlogCard } from "@/components/blog/BlogCard";

type Category = "All" | BlogPost["category"];

type CategoryFilterProps = {
  categories: readonly Category[];
  posts: BlogPost[];
};

export function CategoryFilter({ categories, posts }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const filteredPosts = activeCategory === "All"
    ? posts
    : posts.filter((post) => post.category === activeCategory);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter posts by category">
        {categories.map((category) => (
          <button
            aria-pressed={category === activeCategory}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">
        {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"} in {activeCategory}
      </p>
      {filteredPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
      {filteredPosts.length === 0 && <p className="py-8">No posts in this category yet.</p>}
    </>
  );
}
