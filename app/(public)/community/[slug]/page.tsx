import Image from "next/image";
import { notFound } from "next/navigation";
import { Flag, Heart, MessageCircle } from "lucide-react";
import { CommunityActions } from "@/components/community/community-actions";
import { RatingStars } from "@/components/community/rating-stars";
import { Badge } from "@/components/shared/badge";
import { formatDate } from "@/lib/utils/format";
import { getCommunityPostBySlug } from "@/lib/services/content.service";

export default async function CommunityDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getCommunityPostBySlug(slug);

  if (!post || post.status !== "approved") {
    notFound();
  }

  const cover = post.images[0];

  return (
    <main className="container-shell section-space">
      <article className="mx-auto max-w-4xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        {cover ? (
          <div className="relative aspect-[16/10] bg-slate-100">
            <Image alt={cover.alt} className="object-cover" fill src={cover.url} />
          </div>
        ) : null}

        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full">
                <Image alt={post.author.name} className="object-cover" fill src={post.author.avatar} />
              </div>
              <div>
                <p className="font-semibold text-navy">{post.author.name}</p>
                <p className="text-sm text-slate-500">
                  {post.country}, {post.city} • {formatDate(post.travelDate)}
                </p>
              </div>
            </div>
            <RatingStars rating={post.rating} />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge>{post.category}</Badge>
            <Badge className="bg-slate-100 text-slate-700">{post.usedService}</Badge>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold text-navy">{post.title}</h1>
          <p className="mt-4 text-base leading-8 text-slate-700">{post.content}</p>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-slate-100 py-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <Heart className="h-5 w-5 text-rose-500" />
              {post.likes} bəyənmə
            </span>
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-brand-600" />
              {post.comments.length} şərh
            </span>
            <span className="inline-flex items-center gap-2">
              <Flag className="h-5 w-5 text-slate-500" />
              {formatDate(post.createdAt)}
            </span>
          </div>

          <div className="mt-8 flex justify-end">
            <CommunityActions />
          </div>

          <div className="mt-8">
            <h2 className="font-display text-2xl font-semibold text-navy">Şərhlər</h2>
            <div className="mt-4 space-y-4">
              {post.comments.length ? (
                post.comments.map((comment) => (
                  <div key={comment.id} className="rounded-lg bg-slate-50 p-5">
                    <p className="font-medium text-navy">{comment.author.name}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{comment.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">Hələ şərh yoxdur.</p>
              )}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
