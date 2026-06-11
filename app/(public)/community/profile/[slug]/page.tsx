import Image from "next/image";
import { notFound } from "next/navigation";
import { MessageSquareText } from "lucide-react";
import { CommunityFeedCard } from "@/components/community/community-feed-card";
import { RatingStars } from "@/components/community/rating-stars";
import { Badge } from "@/components/shared/badge";
import {
  getCommunityPosts,
  getCommunityProfileBySlug,
  getReviews
} from "@/lib/services/content.service";

export default async function CommunityProfilePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = await getCommunityProfileBySlug(slug);

  if (!profile) {
    notFound();
  }

  const [posts, reviews] = await Promise.all([getCommunityPosts(), getReviews()]);
  const profilePosts = posts.filter((post) => post.author.id === profile.user.id);
  const profileReviews = reviews.filter((review) => review.author.id === profile.user.id);

  return (
    <main className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="container-shell flex flex-wrap items-center gap-8 py-10">
          <div className="relative h-28 w-28 overflow-hidden rounded-full bg-slate-100">
            <Image alt={profile.user.name} className="object-cover" fill src={profile.avatar} />
          </div>
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-navy">
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="mt-3 text-base leading-7 text-slate-600">{profile.bio}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {profile.visitedCountries.map((country) => (
                <Badge key={country}>{country}</Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {profilePosts.map((post) => (
            <CommunityFeedCard key={post.id} post={post} />
          ))}
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-navy">Profil statistikası</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Post</p>
                <p className="font-display text-3xl font-bold text-navy">{profilePosts.length}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Rəy</p>
                <p className="font-display text-3xl font-bold text-navy">{profileReviews.length}</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <MessageSquareText className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-semibold text-navy">Yazdığı rəylər</h2>
            </div>
            <div className="space-y-4">
              {profileReviews.map((review) => (
                <div key={review.id} className="rounded-lg bg-slate-50 p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="font-semibold text-navy">{review.targetName}</p>
                    <RatingStars rating={review.rating} />
                  </div>
                  <p className="text-sm leading-6 text-slate-600">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
