import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { formatDate } from "@/lib/utils/format";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <a className="card-surface group overflow-hidden" href={`/blog/${post.slug}`}>
      <div className="relative h-52">
        <Image alt={post.title} className="object-cover transition duration-500 group-hover:scale-105" fill src={post.coverImage} />
      </div>
      <div className="p-5">
        <Badge>{post.category.name}</Badge>
        <h3 className="mt-4 font-display text-xl font-semibold text-navy">{post.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
          <span>{formatDate(post.publishedAt)}</span>
          <ArrowUpRight className="h-4 w-4 text-brand-600" />
        </div>
      </div>
    </a>
  );
}
