import { BlogCard } from "@/components/cards/blog-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { getBlogPosts } from "@/lib/services/content.service";

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main className="container-shell section-space">
      <SectionHeading
        eyebrow="Blog"
        title="Səyahət məsləhətləri, vizalar və ölkə bələdçiləri"
        description="SEO yönümlü məzmun strukturu ilə kateqoriyalı blog bölməsi."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}
