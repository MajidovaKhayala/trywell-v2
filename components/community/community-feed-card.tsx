import Image from "next/image";
import Link from "next/link";
import { Flag, Heart, MessageCircle, MoreHorizontal, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { formatDate } from "@/lib/utils/format";
import type { CommunityPost } from "@/types";
import { RatingStars } from "@/components/community/rating-stars";

export function CommunityFeedCard({ post }: { post: CommunityPost }) {
  const cover = post.images[0];

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between p-4">
        <Link className="flex items-center gap-3" href={`/community/profile/${post.author.profileSlug ?? post.author.id}`}>
          <div className="relative h-11 w-11 overflow-hidden rounded-full bg-slate-100">
            <Image alt={post.author.name} className="object-cover" fill src={post.author.avatar} />
          </div>
          <div>
            <p className="font-semibold text-navy">{post.author.name}</p>
            <p className="text-xs text-slate-500">
              {post.country}, {post.city} • {formatDate(post.travelDate)}
            </p>
          </div>
        </Link>
        <button className="rounded-full p-2 text-slate-500 hover:bg-slate-100" type="button">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {cover ? (
        <Link className="relative block aspect-[4/3] bg-slate-100" href={`/community/${post.slug}`}>
          <Image alt={cover.alt} className="object-cover" fill src={cover.url} />
        </Link>
      ) : null}

      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700" type="button">
              <Heart className="h-5 w-5 text-rose-500" />
              {post.likes}
            </button>
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700"
              href={`/community/${post.slug}`}
            >
              <MessageCircle className="h-5 w-5 text-brand-600" />
              {post.comments.length}
            </Link>
          </div>
          <RatingStars rating={post.rating} />
        </div>

        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            <Badge>{post.category}</Badge>
            <Badge className="bg-slate-100 text-slate-700">{post.usedService}</Badge>
          </div>
          <Link href={`/community/${post.slug}`}>
            <h3 className="font-display text-2xl font-semibold text-navy">{post.title}</h3>
          </Link>
          <p className="mt-2 text-sm leading-7 text-slate-600">{post.content}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="inline-flex items-center gap-2 text-sm text-slate-500">
            <Flag className="h-4 w-4" />
            {formatDate(post.createdAt)}
          </div>
          <Button href={`/api/community/reports?targetType=post&targetId=${post.id}`} variant="ghost">
            <ShieldAlert className="mr-2 h-4 w-4" />
            Report
          </Button>
        </div>
      </div>
    </article>
  );
}
