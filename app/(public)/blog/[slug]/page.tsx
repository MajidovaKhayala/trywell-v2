import Image from "next/image";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils/format";
import { getBlogPostBySlug } from "@/lib/services/content.service";

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="container-shell section-space">
      <article className="mx-auto max-w-4xl">
        <div className="relative h-[420px] overflow-hidden rounded-[32px]">
          <Image alt={post.title} className="object-cover" fill src={post.coverImage} />
        </div>
        <p className="mt-8 text-sm uppercase tracking-[0.25em] text-brand-600">{post.category.name}</p>
        <h1 className="mt-4 font-display text-5xl font-bold text-navy">{post.title}</h1>
        <p className="mt-3 text-sm text-slate-500">{formatDate(post.publishedAt)}</p>
        <div className="mt-8 card-surface p-8 text-base leading-8 text-slate-700">{post.content}</div>
      </article>
    </main>
  );
}
