import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";
import { formatDate } from "@/lib/utils/format";
import type { CommunityPost } from "@/types";

export function CommunityCard({ post }: { post: CommunityPost }) {
  return (
    <a className="card-surface p-5" href={`/community/${post.slug}`}>
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 overflow-hidden rounded-full">
          <Image alt={post.author.name} className="object-cover" fill src={post.author.avatar} />
        </div>
        <div>
          <p className="font-semibold text-navy">{post.author.name}</p>
          <p className="text-xs text-slate-500">{formatDate(post.createdAt)}</p>
        </div>
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold text-navy">{post.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{post.content}</p>
      {post.images[0] ? (
        <div className="relative mt-4 h-52 overflow-hidden rounded-3xl">
          <Image alt={post.images[0].alt} className="object-cover" fill src={post.images[0].url} />
        </div>
      ) : null}
      <div className="mt-4 flex gap-5 text-sm text-slate-500">
        <span className="inline-flex items-center gap-2">
          <Heart className="h-4 w-4 text-rose-500" />
          {post.likes}
        </span>
        <span className="inline-flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-brand-600" />
          {post.comments.length}
        </span>
      </div>
    </a>
  );
}
