import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { getAllCategories, getPublishedPosts } from "@/lib/blog";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Writing",
  path: "/blog"
});

export default function BlogIndexPage() {
  return (
    <section className="archive">
      <h1>Writing</h1>
      <CategoryFilter categories={getAllCategories()} posts={getPublishedPosts()} />
    </section>
  );
}
